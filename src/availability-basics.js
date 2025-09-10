import chalk from 'chalk';

/**
 * MÓDULO: AVAILABILITY BASICS
 * 
 * Este módulo explica los conceptos fundamentales de availability:
 * - Qué es availability y cómo se mide
 * - Los "nines" y su significado práctico
 * - Cálculo de uptime y downtime
 * - Ejemplos reales de diferentes niveles de availability
 */

export class AvailabilityCalculator {
  constructor() {
    this.ninesData = {
      2: { percentage: 99, downtimeHours: 87.7, downtimeMinutes: 5262 },
      3: { percentage: 99.9, downtimeHours: 8.8, downtimeMinutes: 526 },
      4: { percentage: 99.99, downtimeHours: 0.88, downtimeMinutes: 52.6 },
      5: { percentage: 99.999, downtimeHours: 0.088, downtimeMinutes: 5.3 },
      6: { percentage: 99.9999, downtimeHours: 0.0088, downtimeMinutes: 0.53 }
    };
  }

  /**
   * Calcula el downtime anual basado en el número de nines
   * @param {number} nines - Número de nines (2-6)
   * @returns {Object} Objeto con porcentaje, horas y minutos de downtime
   */
  calculateDowntime(nines) {
    if (nines < 2 || nines > 6) {
      throw new Error('Los nines deben estar entre 2 y 6');
    }

    const data = this.ninesData[nines];
    return {
      nines,
      percentage: data.percentage,
      uptimePercentage: data.percentage,
      downtimeHours: data.downtimeHours,
      downtimeMinutes: data.downtimeMinutes,
      downtimeSeconds: Math.round(data.downtimeMinutes * 60)
    };
  }

  /**
   * Simula el comportamiento de un servicio con un nivel de availability específico
   * @param {number} nines - Número de nines
   * @param {number} simulationDays - Días a simular
   * @returns {Object} Resultados de la simulación
   */
  simulateService(nines, simulationDays = 30) {
    const data = this.calculateDowntime(nines);
    const totalMinutes = simulationDays * 24 * 60;
    const expectedDowntimeMinutes = (data.downtimeMinutes * simulationDays) / 365;
    
    // Simulación simple: generamos eventos de downtime aleatorios
    const downtimeEvents = [];
    const avgDowntimePerEvent = 30; // minutos promedio por evento
    const expectedEvents = Math.round(expectedDowntimeMinutes / avgDowntimePerEvent);
    
    for (let i = 0; i < expectedEvents; i++) {
      const startTime = Math.random() * totalMinutes;
      const duration = Math.random() * avgDowntimePerEvent * 2; // variación
      downtimeEvents.push({
        start: Math.round(startTime),
        duration: Math.round(duration),
        end: Math.round(startTime + duration)
      });
    }

    const totalDowntime = downtimeEvents.reduce((sum, event) => sum + event.duration, 0);
    const actualUptime = ((totalMinutes - totalDowntime) / totalMinutes) * 100;

    return {
      simulationDays,
      expectedUptime: data.percentage,
      actualUptime: Math.round(actualUptime * 100) / 100,
      downtimeEvents,
      totalDowntimeMinutes: totalDowntime,
      totalDowntimeHours: Math.round((totalDowntime / 60) * 100) / 100
    };
  }

  /**
   * Muestra una tabla comparativa de diferentes niveles de availability
   */
  showAvailabilityComparison() {
    console.log(chalk.bold.blue('\n📊 COMPARACIÓN DE NIVELES DE AVAILABILITY\n'));
    
    const table = [];
    for (let nines = 2; nines <= 6; nines++) {
      const data = this.calculateDowntime(nines);
      table.push([
        `${nines} nines`,
        `${data.percentage}%`,
        `${data.downtimeHours}h`,
        `${data.downtimeMinutes}min`,
        this.getAvailabilityDescription(nines)
      ]);
    }

    console.log('Nines | Uptime | Downtime/año | Downtime/año | Descripción');
    console.log('------|--------|--------------|--------------|------------');
    table.forEach(row => {
      console.log(`${row[0].padEnd(8)} | ${row[1].padEnd(6)} | ${row[2].padEnd(12)} | ${row[3].padEnd(12)} | ${row[4]}`);
    });
  }

  /**
   * Obtiene una descripción del nivel de availability
   * @param {number} nines - Número de nines
   * @returns {string} Descripción del nivel
   */
  getAvailabilityDescription(nines) {
    const descriptions = {
      2: 'Básico (servicios internos)',
      3: 'Estándar (aplicaciones web)',
      4: 'Alto (e-commerce, APIs críticas)',
      5: 'Muy alto (sistemas financieros)',
      6: 'Extremo (sistemas de misión crítica)'
    };
    return descriptions[nines] || 'Desconocido';
  }

  /**
   * Calcula el impacto financiero del downtime
   * @param {number} revenuePerHour - Ingresos por hora
   * @param {number} nines - Número de nines
   * @returns {Object} Impacto financiero del downtime
   */
  calculateFinancialImpact(revenuePerHour, nines) {
    const data = this.calculateDowntime(nines);
    const downtimeCost = revenuePerHour * data.downtimeHours;
    
    return {
      revenuePerHour,
      nines,
      downtimeHours: data.downtimeHours,
      downtimeCost: Math.round(downtimeCost),
      costPerMinute: Math.round(downtimeCost / (data.downtimeHours * 60))
    };
  }
}

/**
 * Función de demostración que ejecuta ejemplos prácticos
 */
export function demonstrateAvailabilityBasics() {
  console.log(chalk.bold.green('🎯 CURSO DE AVAILABILITY - CONCEPTOS BÁSICOS\n'));
  
  const calculator = new AvailabilityCalculator();
  
  // 1. Mostrar comparación de nines
  calculator.showAvailabilityComparison();
  
  console.log(chalk.bold.yellow('\n💡 EJEMPLOS PRÁCTICOS:\n'));
  
  // 2. Ejemplo de e-commerce (4 nines)
  console.log(chalk.cyan('🛒 E-commerce (4 nines - 99.99% uptime):'));
  const ecommerce = calculator.calculateDowntime(4);
  console.log(`   • Uptime: ${ecommerce.uptimePercentage}%`);
  console.log(`   • Downtime anual: ${ecommerce.downtimeHours} horas`);
  console.log(`   • Equivale a: ${ecommerce.downtimeMinutes} minutos al año`);
  
  // 3. Simulación de 30 días
  console.log(chalk.cyan('\n📈 Simulación de 30 días (4 nines):'));
  const simulation = calculator.simulateService(4, 30);
  console.log(`   • Uptime esperado: ${simulation.expectedUptime}%`);
  console.log(`   • Uptime simulado: ${simulation.actualUptime}%`);
  console.log(`   • Eventos de downtime: ${simulation.downtimeEvents.length}`);
  console.log(`   • Downtime total: ${simulation.totalDowntimeHours} horas`);
  
  // 4. Impacto financiero
  console.log(chalk.cyan('\n💰 Impacto financiero (ingresos $10,000/hora):'));
  const financial = calculator.calculateFinancialImpact(10000, 4);
  console.log(`   • Costo del downtime anual: $${financial.downtimeCost.toLocaleString()}`);
  console.log(`   • Costo por minuto de downtime: $${financial.costPerMinute}`);
  
  // 5. Comparación de costos
  console.log(chalk.cyan('\n📊 Comparación de costos (ingresos $10,000/hora):'));
  for (let nines = 2; nines <= 5; nines++) {
    const cost = calculator.calculateFinancialImpact(10000, nines);
    console.log(`   • ${nines} nines: $${cost.downtimeCost.toLocaleString()} anuales`);
  }
  
  console.log(chalk.bold.green('\n✅ Conceptos básicos de availability explicados!\n'));
}

demonstrateAvailabilityBasics();