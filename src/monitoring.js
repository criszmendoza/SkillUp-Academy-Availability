import chalk from 'chalk';
import Table from 'cli-table3';

/**
 * MÓDULO: MONITORING Y OBSERVABILIDAD
 * 
 * Este módulo implementa sistemas de monitoreo para availability:
 * - Métricas en tiempo real
 * - Alertas y notificaciones
 * - Dashboards de estado
 * - Análisis de tendencias
 * - SLA/SLO tracking
 */

/**
 * Métrica individual con historial de valores
 */
export class Metric {
  constructor(name, type = 'counter', unit = '') {
    this.name = name;
    this.type = type; // counter, gauge, histogram
    this.unit = unit;
    this.values = [];
    this.timestamps = [];
    this.maxHistory = 1000; // Mantener últimos 1000 valores
  }

  /**
   * Añade un valor a la métrica
   * @param {number} value - Valor a añadir
   * @param {Date} timestamp - Timestamp del valor (opcional)
   */
  addValue(value, timestamp = new Date()) {
    this.values.push(value);
    this.timestamps.push(timestamp);
    
    // Mantener solo los últimos valores
    if (this.values.length > this.maxHistory) {
      this.values.shift();
      this.timestamps.shift();
    }
  }

  /**
   * Obtiene el valor actual (último)
   * @returns {number} Valor actual
   */
  getCurrentValue() {
    return this.values.length > 0 ? this.values[this.values.length - 1] : 0;
  }

  /**
   * Obtiene estadísticas de la métrica
   * @param {number} lastMinutes - Minutos hacia atrás para calcular stats
   * @returns {Object} Estadísticas de la métrica
   */
  getStats(lastMinutes = 60) {
    const cutoff = new Date(Date.now() - lastMinutes * 60 * 1000);
    const recentValues = this.values.filter((_, index) => this.timestamps[index] >= cutoff);
    
    if (recentValues.length === 0) {
      return {
        current: 0,
        min: 0,
        max: 0,
        avg: 0,
        count: 0
      };
    }

    return {
      current: this.getCurrentValue(),
      min: Math.min(...recentValues),
      max: Math.max(...recentValues),
      avg: Math.round((recentValues.reduce((sum, val) => sum + val, 0) / recentValues.length) * 100) / 100,
      count: recentValues.length
    };
  }

  /**
   * Obtiene la tendencia de la métrica
   * @returns {string} Tendencia: 'up', 'down', 'stable'
   */
  getTrend() {
    if (this.values.length < 2) return 'stable';
    
    const recent = this.values.slice(-10); // Últimos 10 valores
    const firstHalf = recent.slice(0, Math.floor(recent.length / 2));
    const secondHalf = recent.slice(Math.floor(recent.length / 2));
    
    const firstAvg = firstHalf.reduce((sum, val) => sum + val, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((sum, val) => sum + val, 0) / secondHalf.length;
    
    const change = ((secondAvg - firstAvg) / firstAvg) * 100;
    
    if (change > 5) return 'up';
    if (change < -5) return 'down';
    return 'stable';
  }
}

/**
 * Sistema de alertas con diferentes niveles de severidad
 */
export class AlertManager {
  constructor() {
    this.alerts = [];
    this.rules = [];
    this.subscribers = [];
  }

  /**
   * Añade una regla de alerta
   * @param {Object} rule - Regla de alerta
   */
  addRule(rule) {
    this.rules.push({
      id: rule.id,
      name: rule.name,
      metric: rule.metric,
      condition: rule.condition, // 'gt', 'lt', 'eq', 'change'
      threshold: rule.threshold,
      severity: rule.severity, // 'info', 'warning', 'critical'
      enabled: true,
      ...rule
    });
  }

  /**
   * Suscribe un callback para recibir alertas
   * @param {Function} callback - Función a llamar cuando se active una alerta
   */
  subscribe(callback) {
    this.subscribers.push(callback);
  }

  /**
   * Evalúa todas las reglas de alerta
   * @param {Object} metrics - Objeto con métricas actuales
   */
  evaluateRules(metrics) {
    this.rules.forEach(rule => {
      if (!rule.enabled) return;
      
      const metric = metrics[rule.metric];
      if (!metric) return;

      const currentValue = metric.getCurrentValue();
      let shouldAlert = false;

      switch (rule.condition) {
        case 'gt':
          shouldAlert = currentValue > rule.threshold;
          break;
        case 'lt':
          shouldAlert = currentValue < rule.threshold;
          break;
        case 'eq':
          shouldAlert = currentValue === rule.threshold;
          break;
        case 'change':
          const trend = metric.getTrend();
          shouldAlert = (trend === 'up' && rule.threshold > 0) || (trend === 'down' && rule.threshold < 0);
          break;
      }

      if (shouldAlert) {
        this.triggerAlert(rule, currentValue);
      }
    });
  }

  /**
   * Activa una alerta
   * @param {Object} rule - Regla que se activó
   * @param {number} value - Valor que activó la alerta
   */
  triggerAlert(rule, value) {
    const alert = {
      id: `${rule.id}-${Date.now()}`,
      ruleId: rule.id,
      name: rule.name,
      severity: rule.severity,
      value,
      threshold: rule.threshold,
      timestamp: new Date(),
      message: `${rule.name}: ${value} ${rule.condition} ${rule.threshold}`
    };

    this.alerts.push(alert);
    
    // Notificar a suscriptores
    this.subscribers.forEach(callback => callback(alert));
    
    console.log(chalk.red(`🚨 ALERTA ${rule.severity.toUpperCase()}: ${alert.message}`));
  }

  /**
   * Obtiene alertas activas
   * @returns {Array} Lista de alertas activas
   */
  getActiveAlerts() {
    return this.alerts.filter(alert => {
      const age = Date.now() - alert.timestamp.getTime();
      return age < 300000; // Alertas de los últimos 5 minutos
    });
  }

  /**
   * Resuelve una alerta
   * @param {string} alertId - ID de la alerta a resolver
   */
  resolveAlert(alertId) {
    const alert = this.alerts.find(a => a.id === alertId);
    if (alert) {
      alert.resolved = true;
      alert.resolvedAt = new Date();
      console.log(chalk.green(`✅ Alerta resuelta: ${alert.name}`));
    }
  }
}

/**
 * Dashboard que muestra métricas y estado del sistema
 */
export class Dashboard {
  constructor(title = 'System Dashboard') {
    this.title = title;
    this.metrics = {};
    this.alertManager = new AlertManager();
    this.refreshInterval = 5000; // 5 segundos
    this.intervalId = null;
  }

  /**
   * Añade una métrica al dashboard
   * @param {string} name - Nombre de la métrica
   * @param {Metric} metric - Objeto métrica
   */
  addMetric(name, metric) {
    this.metrics[name] = metric;
  }

  /**
   * Configura alertas por defecto
   */
  setupDefaultAlerts() {
    // Alerta de uptime bajo
    this.alertManager.addRule({
      id: 'low-uptime',
      name: 'Uptime Bajo',
      metric: 'uptime',
      condition: 'lt',
      threshold: 99.0,
      severity: 'critical'
    });

    // Alerta de alta latencia
    this.alertManager.addRule({
      id: 'high-latency',
      name: 'Latencia Alta',
      metric: 'responseTime',
      condition: 'gt',
      threshold: 1000,
      severity: 'warning'
    });

    // Alerta de muchos errores
    this.alertManager.addRule({
      id: 'high-error-rate',
      name: 'Tasa de Error Alta',
      metric: 'errorRate',
      condition: 'gt',
      threshold: 5.0,
      severity: 'critical'
    });

    // Suscribirse a alertas
    this.alertManager.subscribe((alert) => {
      this.displayAlert(alert);
    });
  }

  /**
   * Muestra una alerta en el dashboard
   * @param {Object} alert - Alerta a mostrar
   */
  displayAlert(alert) {
    const severityColors = {
      info: chalk.blue,
      warning: chalk.yellow,
      critical: chalk.red
    };
    
    const color = severityColors[alert.severity] || chalk.white;
    console.log(color(`\n🚨 ${alert.severity.toUpperCase()}: ${alert.message}`));
  }

  /**
   * Renderiza el dashboard
   */
  render() {
    console.clear();
    console.log(chalk.bold.blue(`\n📊 ${this.title}\n`));
    
    // Evaluar alertas
    this.alertManager.evaluateRules(this.metrics);
    
    // Mostrar métricas principales
    this.renderMetricsTable();
    
    // Mostrar alertas activas
    this.renderAlerts();
    
    // Mostrar estado general
    this.renderSystemStatus();
  }

  /**
   * Renderiza tabla de métricas
   */
  renderMetricsTable() {
    const table = new Table({
      head: ['Métrica', 'Valor Actual', 'Min', 'Max', 'Promedio', 'Tendencia'],
      colWidths: [20, 15, 10, 10, 12, 10]
    });

    Object.entries(this.metrics).forEach(([name, metric]) => {
      const stats = metric.getStats();
      const trend = metric.getTrend();
      const trendIcon = {
        up: '📈',
        down: '📉',
        stable: '➡️'
      }[trend];

      table.push([
        name,
        `${stats.current}${metric.unit}`,
        `${stats.min}${metric.unit}`,
        `${stats.max}${metric.unit}`,
        `${stats.avg}${metric.unit}`,
        trendIcon
      ]);
    });

    console.log(table.toString());
  }

  /**
   * Renderiza alertas activas
   */
  renderAlerts() {
    const activeAlerts = this.alertManager.getActiveAlerts();
    
    if (activeAlerts.length > 0) {
      console.log(chalk.bold.red('\n🚨 ALERTAS ACTIVAS:\n'));
      
      activeAlerts.forEach(alert => {
        const severityColors = {
          info: chalk.blue,
          warning: chalk.yellow,
          critical: chalk.red
        };
        
        const color = severityColors[alert.severity] || chalk.white;
        console.log(color(`  • ${alert.name}: ${alert.value} (${alert.severity})`));
      });
    } else {
      console.log(chalk.green('\n✅ Sin alertas activas'));
    }
  }

  /**
   * Renderiza estado general del sistema
   */
  renderSystemStatus() {
    const uptime = this.metrics.uptime?.getCurrentValue() || 0;
    const responseTime = this.metrics.responseTime?.getCurrentValue() || 0;
    const errorRate = this.metrics.errorRate?.getCurrentValue() || 0;
    
    let status = '🟢 HEALTHY';
    let statusColor = chalk.green;
    
    if (uptime < 99.0 || errorRate > 5.0) {
      status = '🔴 CRITICAL';
      statusColor = chalk.red;
    } else if (uptime < 99.9 || errorRate > 1.0 || responseTime > 1000) {
      status = '🟡 WARNING';
      statusColor = chalk.yellow;
    }
    
    console.log(chalk.bold(`\nEstado del Sistema: ${statusColor(status)}`));
    console.log(`Uptime: ${uptime}% | Latencia: ${responseTime}ms | Error Rate: ${errorRate}%`);
  }

  /**
   * Inicia el dashboard en modo live
   */
  start() {
    console.log(chalk.green('🚀 Iniciando dashboard en modo live...'));
    
    this.intervalId = setInterval(() => {
      this.render();
    }, this.refreshInterval);
  }

  /**
   * Detiene el dashboard
   */
  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    console.log(chalk.yellow('⏹️  Dashboard detenido'));
  }
}

/**
 * Simulador de monitoreo que genera métricas realistas
 */
export class MonitoringSimulator {
  constructor() {
    this.dashboard = new Dashboard('Sistema de E-commerce - Monitoreo');
    this.setupMetrics();
    this.setupDefaultAlerts();
    this.isRunning = false;
  }

  /**
   * Configura las métricas del sistema
   */
  setupMetrics() {
    // Métricas principales
    this.dashboard.addMetric('uptime', new Metric('uptime', 'gauge', '%'));
    this.dashboard.addMetric('responseTime', new Metric('responseTime', 'gauge', 'ms'));
    this.dashboard.addMetric('errorRate', new Metric('errorRate', 'gauge', '%'));
    this.dashboard.addMetric('requestsPerSecond', new Metric('requestsPerSecond', 'gauge', 'req/s'));
    this.dashboard.addMetric('activeConnections', new Metric('activeConnections', 'gauge', 'conn'));
    this.dashboard.addMetric('cpuUsage', new Metric('cpuUsage', 'gauge', '%'));
    this.dashboard.addMetric('memoryUsage', new Metric('memoryUsage', 'gauge', '%'));
  }

  /**
   * Configura alertas por defecto
   */
  setupDefaultAlerts() {
    this.dashboard.setupDefaultAlerts();
  }

  /**
   * Simula métricas realistas
   */
  simulateMetrics() {
    const now = new Date();
    
    // Uptime: normalmente 99.9%+ con pequeñas variaciones
    const baseUptime = 99.95;
    const uptimeVariation = (Math.random() - 0.5) * 0.1;
    const uptime = Math.max(99.0, Math.min(100, baseUptime + uptimeVariation));
    
    // Response time: 50-200ms normalmente, picos ocasionales
    let responseTime = 50 + Math.random() * 150;
    if (Math.random() < 0.05) { // 5% chance de pico
      responseTime = 200 + Math.random() * 800;
    }
    
    // Error rate: normalmente < 1%, picos ocasionales
    let errorRate = Math.random() * 0.5;
    if (Math.random() < 0.02) { // 2% chance de pico de errores
      errorRate = 1 + Math.random() * 10;
    }
    
    // Requests per second: variación normal
    const baseRPS = 100;
    const rpsVariation = (Math.random() - 0.5) * 50;
    const requestsPerSecond = Math.max(0, baseRPS + rpsVariation);
    
    // Active connections: correlacionado con RPS
    const activeConnections = Math.round(requestsPerSecond * (0.5 + Math.random() * 0.5));
    
    // CPU usage: correlacionado con requests
    const cpuUsage = Math.min(100, 20 + (requestsPerSecond / 2) + Math.random() * 20);
    
    // Memory usage: más estable
    const memoryUsage = 60 + Math.random() * 20;
    
    // Actualizar métricas
    this.dashboard.metrics.uptime.addValue(uptime, now);
    this.dashboard.metrics.responseTime.addValue(Math.round(responseTime), now);
    this.dashboard.metrics.errorRate.addValue(Math.round(errorRate * 100) / 100, now);
    this.dashboard.metrics.requestsPerSecond.addValue(Math.round(requestsPerSecond), now);
    this.dashboard.metrics.activeConnections.addValue(activeConnections, now);
    this.dashboard.metrics.cpuUsage.addValue(Math.round(cpuUsage), now);
    this.dashboard.metrics.memoryUsage.addValue(Math.round(memoryUsage), now);
  }

  /**
   * Simula un incidente (degradación del servicio)
   * @param {number} duration - Duración del incidente en segundos
   */
  simulateIncident(duration = 30) {
    console.log(chalk.red(`\n💥 SIMULANDO INCIDENTE - Duración: ${duration}s\n`));
    
    const startTime = Date.now();
    const incidentInterval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      
      if (elapsed >= duration) {
        clearInterval(incidentInterval);
        console.log(chalk.green('\n✅ Incidente resuelto - servicio normalizado'));
        return;
      }
      
      // Durante el incidente: uptime bajo, latencia alta, muchos errores
      const severity = Math.max(0, 1 - (elapsed / duration)); // Severidad decreciente
      
      const uptime = 95 + severity * 4; // 95-99%
      const responseTime = 500 + severity * 1000; // 500-1500ms
      const errorRate = 5 + severity * 15; // 5-20%
      
      this.dashboard.metrics.uptime.addValue(uptime);
      this.dashboard.metrics.responseTime.addValue(responseTime);
      this.dashboard.metrics.errorRate.addValue(errorRate);
    }, 1000);
  }

  /**
   * Inicia la simulación
   * @param {number} duration - Duración en segundos (0 = infinito)
   */
  start(duration = 0) {
    this.isRunning = true;
    console.log(chalk.green('🚀 Iniciando simulación de monitoreo...'));
    
    // Generar métricas cada segundo
    const metricInterval = setInterval(() => {
      if (!this.isRunning) {
        clearInterval(metricInterval);
        return;
      }
      this.simulateMetrics();
    }, 1000);
    
    // Iniciar dashboard
    this.dashboard.start();
    
    // Simular incidente después de 30 segundos
    setTimeout(() => {
      if (this.isRunning) {
        this.simulateIncident(20);
      }
    }, 30000);
    
    // Detener después de la duración especificada
    if (duration > 0) {
      setTimeout(() => {
        this.stop();
      }, duration * 1000);
    }
  }

  /**
   * Detiene la simulación
   */
  stop() {
    this.isRunning = false;
    this.dashboard.stop();
    console.log(chalk.yellow('\n⏹️  Simulación de monitoreo detenida'));
  }
}

/**
 * Función de demostración del sistema de monitoreo
 */
export function demonstrateMonitoring() {
  console.log(chalk.bold.green('🎯 CURSO DE MONITORING - OBSERVABILIDAD Y ALERTAS\n'));
  
  const simulator = new MonitoringSimulator();
  
  console.log(chalk.cyan('📊 Iniciando dashboard de monitoreo...'));
  console.log(chalk.cyan('💡 El dashboard se actualiza cada 5 segundos'));
  console.log(chalk.cyan('🚨 Se simulará un incidente después de 30 segundos'));
  console.log(chalk.cyan('⏹️  Presiona Ctrl+C para detener\n'));
  
  // Iniciar simulación por 2 minutos
  simulator.start(120);
  
  // Manejar Ctrl+C
  process.on('SIGINT', () => {
    console.log(chalk.yellow('\n\n⏹️  Deteniendo simulación...'));
    simulator.stop();
    process.exit(0);
  });
}

demonstrateMonitoring();