import chalk from 'chalk';
import { createInterface } from 'readline';
import { demonstrateAvailabilityBasics } from './availability-basics.js';
import { demonstrateHighAvailability } from './high-availability.js';
import { demonstrateMonitoring } from './monitoring.js';

/**
 * CURSO DE AVAILABILITY EN JAVASCRIPT
 * 
 * Este es el archivo principal que integra todos los módulos del curso:
 * - Conceptos básicos de availability
 * - Patrones de High Availability
 * - Monitoreo y observabilidad
 * - Ejemplos prácticos y simulaciones
 */

class AvailabilityCourse {
  constructor() {
    this.rl = createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  /**
   * Muestra el menú principal del curso
   */
  showMainMenu() {
    console.clear();
    console.log(chalk.bold.green('🎯 CURSO DE AVAILABILITY EN JAVASCRIPT\n'));
    console.log(chalk.cyan('Bienvenido al curso completo de availability para desarrolladores semi-senior.\n'));
    console.log(chalk.yellow('Este curso cubre todos los conceptos fundamentales con ejemplos prácticos:\n'));
    
    console.log(chalk.bold.blue('📚 MÓDULOS DISPONIBLES:\n'));
    console.log(chalk.white('1. 📊 Conceptos Básicos de Availability'));
    console.log(chalk.gray('   • Nines y porcentajes de uptime'));
    console.log(chalk.gray('   • Cálculo de downtime anual'));
    console.log(chalk.gray('   • Impacto financiero del downtime'));
    console.log(chalk.gray('   • Simulaciones de servicios\n'));
    
    console.log(chalk.white('2. 🏗️  High Availability (HA)'));
    console.log(chalk.gray('   • Redundancia y failover'));
    console.log(chalk.gray('   • Load balancing strategies'));
    console.log(chalk.gray('   • Circuit breakers'));
    console.log(chalk.gray('   • Health checks y recuperación\n'));
    
    console.log(chalk.white('3. 📈 Monitoreo y Observabilidad'));
    console.log(chalk.gray('   • Métricas en tiempo real'));
    console.log(chalk.gray('   • Sistema de alertas'));
    console.log(chalk.gray('   • Dashboards interactivos'));
    console.log(chalk.gray('   • Simulación de incidentes\n'));
    
    console.log(chalk.white('4. 🚀 Demo Completo'));
    console.log(chalk.gray('   • Ejecuta todos los módulos en secuencia'));
    console.log(chalk.gray('   • Experiencia completa del curso\n'));
    
    console.log(chalk.white('5. ❓ Información del Curso'));
    console.log(chalk.gray('   • Objetivos y estructura'));
    console.log(chalk.gray('   • Prerrequisitos y recomendaciones\n'));
    
    console.log(chalk.white('0. 🚪 Salir\n'));
  }

  /**
   * Muestra información detallada del curso
   */
  showCourseInfo() {
    console.clear();
    console.log(chalk.bold.blue('📖 INFORMACIÓN DEL CURSO\n'));
    
    console.log(chalk.bold.yellow('🎯 OBJETIVOS:'));
    console.log(chalk.white('• Comprender los conceptos fundamentales de availability'));
    console.log(chalk.white('• Aprender patrones de High Availability en la práctica'));
    console.log(chalk.white('• Implementar sistemas de monitoreo efectivos'));
    console.log(chalk.white('• Entender el impacto financiero de la disponibilidad'));
    console.log(chalk.white('• Aplicar mejores prácticas de observabilidad\n'));
    
    console.log(chalk.bold.yellow('👨‍💻 PREREQUISITOS:'));
    console.log(chalk.white('• Conocimientos básicos de JavaScript (ES6+)'));
    console.log(chalk.white('• Experiencia con Node.js'));
    console.log(chalk.white('• Familiaridad con conceptos de sistemas distribuidos'));
    console.log(chalk.white('• Nivel: Desarrollador semi-senior\n'));
    
    console.log(chalk.bold.yellow('📚 ESTRUCTURA:'));
    console.log(chalk.white('1. Módulo 1: Conceptos básicos (15-20 min)'));
    console.log(chalk.white('2. Módulo 2: High Availability (20-25 min)'));
    console.log(chalk.white('3. Módulo 3: Monitoreo (15-20 min)'));
    console.log(chalk.white('4. Demo completo (5-10 min)\n'));
    
    console.log(chalk.bold.yellow('🛠️  TECNOLOGÍAS UTILIZADAS:'));
    console.log(chalk.white('• Node.js con ES6 modules'));
    console.log(chalk.white('• Chalk para colores en consola'));
    console.log(chalk.white('• CLI Table para visualización'));
    console.log(chalk.white('• Simulaciones realistas de sistemas\n'));
    
    console.log(chalk.bold.yellow('💡 RECOMENDACIONES:'));
    console.log(chalk.white('• Ejecuta cada módulo individualmente primero'));
    console.log(chalk.white('• Experimenta con diferentes parámetros'));
    console.log(chalk.white('• Observa cómo cambian las métricas en tiempo real'));
    console.log(chalk.white('• Usa Ctrl+C para detener simulaciones\n'));
    
    this.waitForEnter();
  }

  /**
   * Ejecuta el demo completo
   */
  async runCompleteDemo() {
    console.clear();
    console.log(chalk.bold.green('🚀 DEMO COMPLETO - CURSO DE AVAILABILITY\n'));
    console.log(chalk.cyan('Ejecutando todos los módulos en secuencia...\n'));
    
    try {
      // Módulo 1: Conceptos básicos
      console.log(chalk.bold.yellow('📊 MÓDULO 1: CONCEPTOS BÁSICOS\n'));
      demonstrateAvailabilityBasics();
      
      await this.sleep(3000);
      
      // Módulo 2: High Availability
      console.log(chalk.bold.yellow('\n🏗️  MÓDULO 2: HIGH AVAILABILITY\n'));
      demonstrateHighAvailability();
      
      await this.sleep(5000);
      
      // Módulo 3: Monitoreo
      console.log(chalk.bold.yellow('\n📈 MÓDULO 3: MONITORING\n'));
      demonstrateMonitoring();
      
      await this.sleep(2000);
      
      console.log(chalk.bold.green('\n✅ DEMO COMPLETO FINALIZADO\n'));
      console.log(chalk.cyan('Has completado el curso de availability!'));
      console.log(chalk.cyan('Puedes ejecutar módulos individuales desde el menú principal.\n'));
      
    } catch (error) {
      console.error(chalk.red('Error durante el demo:', error.message));
    }
    
    this.waitForEnter();
  }

  /**
   * Ejecuta un módulo específico
   * @param {number} moduleNumber - Número del módulo a ejecutar
   */
  async runModule(moduleNumber) {
    console.clear();
    
    try {
      switch (moduleNumber) {
        case 1:
          console.log(chalk.bold.blue('📊 MÓDULO 1: CONCEPTOS BÁSICOS DE AVAILABILITY\n'));
          demonstrateAvailabilityBasics();
          break;
          
        case 2:
          console.log(chalk.bold.blue('🏗️  MÓDULO 2: HIGH AVAILABILITY\n'));
          demonstrateHighAvailability();
          break;
          
        case 3:
          console.log(chalk.bold.blue('📈 MÓDULO 3: MONITORING Y OBSERVABILIDAD\n'));
          demonstrateMonitoring();
          break;
          
        default:
          console.log(chalk.red('❌ Módulo no válido'));
          return;
      }
      
      console.log(chalk.bold.green('\n✅ Módulo completado\n'));
      
    } catch (error) {
      console.error(chalk.red('Error ejecutando módulo:', error.message));
    }
    
    this.waitForEnter();
  }

  /**
   * Espera a que el usuario presione Enter
   */
  waitForEnter() {
    return new Promise((resolve) => {
      this.rl.question(chalk.cyan('\nPresiona Enter para continuar...'), () => {
        resolve();
      });
    });
  }

  /**
   * Pausa la ejecución por un tiempo determinado
   * @param {number} ms - Milisegundos a esperar
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Maneja la selección del menú
   * @param {string} choice - Opción seleccionada
   */
  async handleMenuChoice(choice) {
    switch (choice.trim()) {
      case '1':
        await this.runModule(1);
        break;
        
      case '2':
        await this.runModule(2);
        break;
        
      case '3':
        await this.runModule(3);
        break;
        
      case '4':
        await this.runCompleteDemo();
        break;
        
      case '5':
        await this.showCourseInfo();
        break;
        
      case '0':
        console.log(chalk.green('\n👋 ¡Gracias por usar el curso de availability!'));
        console.log(chalk.cyan('¡Hasta la próxima!'));
        this.rl.close();
        process.exit(0);
        break;
        
      default:
        console.log(chalk.red('\n❌ Opción no válida. Por favor, selecciona una opción del 0 al 5.'));
        await this.sleep(1000);
    }
  }

  /**
   * Inicia el curso interactivo
   */
  async start() {
    console.log(chalk.bold.green('🎯 Iniciando Curso de Availability...\n'));
    await this.sleep(1000);
    
    while (true) {
      this.showMainMenu();
      
      const choice = await new Promise((resolve) => {
        this.rl.question(chalk.yellow('Selecciona una opción (0-5): '), resolve);
      });
      
      await this.handleMenuChoice(choice);
    }
  }

  /**
   * Cierra el curso y limpia recursos
   */
  close() {
    this.rl.close();
  }
}

/**
 * Función principal que inicia el curso
 */
async function main() {
  const course = new AvailabilityCourse();
  
  // Manejar Ctrl+C para salida limpia
  process.on('SIGINT', () => {
    console.log(chalk.yellow('\n\n👋 Saliendo del curso...'));
    course.close();
    process.exit(0);
  });
  
  try {
    await course.start();
  } catch (error) {
    console.error(chalk.red('Error fatal:', error.message));
    course.close();
    process.exit(1);
  }
}

main();

export { AvailabilityCourse };