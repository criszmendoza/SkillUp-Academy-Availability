import chalk from 'chalk';

/**
 * MÓDULO: HIGH AVAILABILITY (HA)
 * 
 * Este módulo implementa patrones de alta disponibilidad:
 * - Redundancia y failover
 * - Load balancing
 * - Circuit breakers
 * - Health checks
 * - Graceful degradation
 */

/**
 * Simula un servidor individual con su estado de salud
 */
export class Server {
  constructor(id, name, failureRate = 0.01) {
    this.id = id;
    this.name = name;
    this.failureRate = failureRate; // Probabilidad de fallo por request
    this.isHealthy = true;
    this.requestCount = 0;
    this.failureCount = 0;
    this.lastHealthCheck = Date.now();
    this.responseTime = 50 + Math.random() * 100; // 50-150ms
  }

  /**
   * Procesa una request y simula posibles fallos
   * @param {string} requestId - ID de la request
   * @returns {Object} Resultado de la request
   */
  async processRequest(requestId) {
    this.requestCount++;
    
    // Simular fallo basado en failureRate
    if (Math.random() < this.failureRate) {
      this.failureCount++;
      this.isHealthy = false;
      throw new Error(`Server ${this.name} failed processing request ${requestId}`);
    }

    // Simular tiempo de procesamiento
    await new Promise(resolve => setTimeout(resolve, this.responseTime));

    return {
      serverId: this.id,
      serverName: this.name,
      requestId,
      responseTime: this.responseTime,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Realiza un health check del servidor
   * @returns {boolean} Estado de salud del servidor
   */
  healthCheck() {
    const now = Date.now();
    const timeSinceLastCheck = now - this.lastHealthCheck;
    
    // Simular recuperación después de un tiempo
    if (!this.isHealthy && timeSinceLastCheck > 30000) { // 30 segundos
      this.isHealthy = true;
    }
    
    this.lastHealthCheck = now;
    return this.isHealthy;
  }

  /**
   * Obtiene estadísticas del servidor
   * @returns {Object} Estadísticas del servidor
   */
  getStats() {
    const uptime = this.requestCount > 0 ? ((this.requestCount - this.failureCount) / this.requestCount) * 100 : 100;
    
    return {
      id: this.id,
      name: this.name,
      isHealthy: this.isHealthy,
      uptime: Math.round(uptime * 100) / 100,
      requestCount: this.requestCount,
      failureCount: this.failureCount,
      responseTime: this.responseTime
    };
  }
}

/**
 * Load Balancer que distribuye requests entre servidores
 */
export class LoadBalancer {
  constructor(strategy = 'round-robin') {
    this.servers = [];
    this.strategy = strategy;
    this.currentIndex = 0;
    this.circuitBreakerThreshold = 5; // Fallos consecutivos antes de abrir circuit
    this.circuitBreakerTimeout = 60000; // 1 minuto
    this.circuitBreakerState = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.failureCount = 0;
    this.lastFailureTime = 0;
  }

  /**
   * Añade un servidor al pool
   * @param {Server} server - Servidor a añadir
   */
  addServer(server) {
    this.servers.push(server);
    console.log(chalk.green(`✅ Servidor ${server.name} añadido al load balancer`));
  }

  /**
   * Remueve un servidor del pool
   * @param {string} serverId - ID del servidor a remover
   */
  removeServer(serverId) {
    this.servers = this.servers.filter(s => s.id !== serverId);
    console.log(chalk.yellow(`⚠️  Servidor ${serverId} removido del load balancer`));
  }

  /**
   * Obtiene el siguiente servidor según la estrategia
   * @returns {Server|null} Servidor seleccionado
   */
  getNextServer() {
    const healthyServers = this.servers.filter(s => s.healthCheck());
    
    if (healthyServers.length === 0) {
      return null;
    }

    switch (this.strategy) {
      case 'round-robin':
        const server = healthyServers[this.currentIndex % healthyServers.length];
        this.currentIndex++;
        return server;
      
      case 'least-connections':
        return healthyServers.reduce((min, server) => 
          server.requestCount < min.requestCount ? server : min
        );
      
      case 'random':
        return healthyServers[Math.floor(Math.random() * healthyServers.length)];
      
      default:
        return healthyServers[0];
    }
  }

  /**
   * Procesa una request a través del load balancer
   * @param {string} requestId - ID de la request
   * @returns {Object} Resultado de la request
   */
  async processRequest(requestId) {
    // Verificar circuit breaker
    if (this.circuitBreakerState === 'OPEN') {
      const now = Date.now();
      if (now - this.lastFailureTime > this.circuitBreakerTimeout) {
        this.circuitBreakerState = 'HALF_OPEN';
        console.log(chalk.blue('🔄 Circuit breaker en estado HALF_OPEN'));
      } else {
        throw new Error('Circuit breaker está ABIERTO - servicio no disponible');
      }
    }

    const server = this.getNextServer();
    
    if (!server) {
      throw new Error('No hay servidores disponibles');
    }

    try {
      const result = await server.processRequest(requestId);
      
      // Resetear circuit breaker en caso de éxito
      if (this.circuitBreakerState === 'HALF_OPEN') {
        this.circuitBreakerState = 'CLOSED';
        this.failureCount = 0;
        console.log(chalk.green('✅ Circuit breaker cerrado - servicio recuperado'));
      }
      
      return result;
    } catch (error) {
      this.failureCount++;
      this.lastFailureTime = Date.now();
      
      // Abrir circuit breaker si se alcanza el threshold
      if (this.failureCount >= this.circuitBreakerThreshold) {
        this.circuitBreakerState = 'OPEN';
        console.log(chalk.red(`🚨 Circuit breaker ABIERTO - ${this.failureCount} fallos consecutivos`));
      }
      
      throw error;
    }
  }

  /**
   * Obtiene estadísticas del load balancer
   * @returns {Object} Estadísticas del load balancer
   */
  getStats() {
    const healthyServers = this.servers.filter(s => s.healthCheck());
    const totalRequests = this.servers.reduce((sum, s) => sum + s.requestCount, 0);
    const totalFailures = this.servers.reduce((sum, s) => sum + s.failureCount, 0);
    
    return {
      strategy: this.strategy,
      totalServers: this.servers.length,
      healthyServers: healthyServers.length,
      circuitBreakerState: this.circuitBreakerState,
      failureCount: this.failureCount,
      totalRequests,
      totalFailures,
      overallUptime: totalRequests > 0 ? ((totalRequests - totalFailures) / totalRequests) * 100 : 100,
      servers: this.servers.map(s => s.getStats())
    };
  }
}

/**
 * Sistema de Health Check que monitorea servidores
 */
export class HealthChecker {
  constructor(intervalMs = 5000) {
    this.intervalMs = intervalMs;
    this.intervalId = null;
    this.callbacks = [];
  }

  /**
   * Añade un callback para notificaciones de salud
   * @param {Function} callback - Función a llamar cuando cambie el estado
   */
  onHealthChange(callback) {
    this.callbacks.push(callback);
  }

  /**
   * Inicia el monitoreo de salud
   * @param {LoadBalancer} loadBalancer - Load balancer a monitorear
   */
  startMonitoring(loadBalancer) {
    this.intervalId = setInterval(() => {
      const stats = loadBalancer.getStats();
      const previousHealthyCount = this.previousHealthyCount || 0;
      
      if (stats.healthyServers !== previousHealthyCount) {
        this.callbacks.forEach(callback => callback(stats));
        console.log(chalk.blue(`🏥 Health Check: ${stats.healthyServers}/${stats.totalServers} servidores saludables`));
      }
      
      this.previousHealthyCount = stats.healthyServers;
    }, this.intervalMs);
  }

  /**
   * Detiene el monitoreo de salud
   */
  stopMonitoring() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

/**
 * Simulador de High Availability que demuestra todos los conceptos
 */
export class HighAvailabilitySimulator {
  constructor() {
    this.loadBalancer = new LoadBalancer('round-robin');
    this.healthChecker = new HealthChecker(2000); // Check cada 2 segundos
    this.requestCount = 0;
  }

  /**
   * Configura un escenario de HA con múltiples servidores
   */
  setupScenario() {
    console.log(chalk.bold.blue('\n🏗️  CONFIGURANDO ESCENARIO DE HIGH AVAILABILITY\n'));
    
    // Crear servidores con diferentes tasas de fallo
    const servers = [
      new Server('srv-1', 'Web Server 1', 0.01), // 1% fallo
      new Server('srv-2', 'Web Server 2', 0.02), // 2% fallo
      new Server('srv-3', 'Web Server 3', 0.005), // 0.5% fallo
      new Server('srv-4', 'Web Server 4', 0.03), // 3% fallo
    ];

    // Añadir servidores al load balancer
    servers.forEach(server => this.loadBalancer.addServer(server));

    // Configurar health checker
    this.healthChecker.onHealthChange((stats) => {
      if (stats.healthyServers < stats.totalServers) {
        console.log(chalk.yellow(`⚠️  ALERTA: Solo ${stats.healthyServers}/${stats.totalServers} servidores saludables`));
      }
    });

    this.healthChecker.startMonitoring(this.loadBalancer);
  }

  /**
   * Simula tráfico de requests
   * @param {number} requestCount - Número de requests a simular
   * @param {number} delayMs - Delay entre requests en ms
   */
  async simulateTraffic(requestCount = 100, delayMs = 100) {
    console.log(chalk.bold.yellow(`\n🚀 SIMULANDO ${requestCount} REQUESTS\n`));
    
    const results = {
      successful: 0,
      failed: 0,
      errors: []
    };

    for (let i = 0; i < requestCount; i++) {
      this.requestCount++;
      const requestId = `req-${this.requestCount}`;
      
      try {
        const result = await this.loadBalancer.processRequest(requestId);
        results.successful++;
        
        if (i % 20 === 0) { // Log cada 20 requests
          console.log(chalk.green(`✅ Request ${requestId} procesada por ${result.serverName} (${result.responseTime}ms)`));
        }
      } catch (error) {
        results.failed++;
        results.errors.push({
          requestId,
          error: error.message,
          timestamp: new Date().toISOString()
        });
        
        console.log(chalk.red(`❌ Request ${requestId} falló: ${error.message}`));
      }

      // Delay entre requests
      if (delayMs > 0) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }

    return results;
  }

  /**
   * Simula fallo de servidor
   * @param {string} serverId - ID del servidor a fallar
   */
  simulateServerFailure(serverId) {
    const server = this.loadBalancer.servers.find(s => s.id === serverId);
    if (server) {
      server.isHealthy = false;
      console.log(chalk.red(`💥 Simulando fallo del servidor ${server.name}`));
    }
  }

  /**
   * Muestra estadísticas detalladas
   */
  showDetailedStats() {
    console.log(chalk.bold.blue('\n📊 ESTADÍSTICAS DETALLADAS\n'));
    
    const stats = this.loadBalancer.getStats();
    
    console.log(chalk.cyan('Load Balancer:'));
    console.log(`  • Estrategia: ${stats.strategy}`);
    console.log(`  • Servidores totales: ${stats.totalServers}`);
    console.log(`  • Servidores saludables: ${stats.healthyServers}`);
    console.log(`  • Circuit Breaker: ${stats.circuitBreakerState}`);
    console.log(`  • Requests totales: ${stats.totalRequests}`);
    console.log(`  • Fallos totales: ${stats.totalFailures}`);
    console.log(`  • Uptime general: ${Math.round(stats.overallUptime * 100) / 100}%`);
    
    console.log(chalk.cyan('\nServidores individuales:'));
    stats.servers.forEach(server => {
      const status = server.isHealthy ? chalk.green('✅') : chalk.red('❌');
      console.log(`  ${status} ${server.name}: ${server.uptime}% uptime, ${server.requestCount} requests, ${server.failureCount} fallos`);
    });
  }

  /**
   * Detiene la simulación
   */
  stop() {
    this.healthChecker.stopMonitoring();
    console.log(chalk.yellow('\n⏹️  Simulación detenida'));
  }
}

/**
 * Función de demostración de High Availability
 */
export function demonstrateHighAvailability() {
  console.log(chalk.bold.green('🎯 CURSO DE HIGH AVAILABILITY - PATRONES AVANZADOS\n'));
  
  const simulator = new HighAvailabilitySimulator();
  
  // Configurar escenario
  simulator.setupScenario();
  
  // Simular tráfico normal
  setTimeout(async () => {
    const results = await simulator.simulateTraffic(50, 50);
    
    console.log(chalk.bold.yellow('\n📈 RESULTADOS DE LA SIMULACIÓN:'));
    console.log(`  • Requests exitosas: ${results.successful}`);
    console.log(`  • Requests fallidas: ${results.failed}`);
    console.log(`  • Tasa de éxito: ${Math.round((results.successful / (results.successful + results.failed)) * 100)}%`);
    
    // Mostrar estadísticas
    simulator.showDetailedStats();
    
    // Simular fallo de servidor
    console.log(chalk.bold.red('\n💥 SIMULANDO FALLO DE SERVIDOR\n'));
    simulator.simulateServerFailure('srv-1');
    
    // Continuar con tráfico después del fallo
    setTimeout(async () => {
      const resultsAfterFailure = await simulator.simulateTraffic(30, 50);
      
      console.log(chalk.bold.yellow('\n📈 RESULTADOS DESPUÉS DEL FALLO:'));
      console.log(`  • Requests exitosas: ${resultsAfterFailure.successful}`);
      console.log(`  • Requests fallidas: ${resultsAfterFailure.failed}`);
      
      simulator.showDetailedStats();
      simulator.stop();
    }, 2000);
    
  }, 1000);
}

demonstrateHighAvailability();