# 🎯 Curso de Availability en JavaScript

**Parte del Curso: Systems Design Fundamentals**  
**Escuela: SkillUp Academy**  
**Instructor: Cristian Mendoza**

---

## 🎯 Descripción del Proyecto

Este proyecto es una implementación práctica de **conceptos de availability y alta disponibilidad** usando JavaScript moderno, diseñado como parte del curso "Systems Design Fundamentals" en SkillUp Academy.

El proyecto demuestra los conceptos fundamentales de la disponibilidad de sistemas a través de un curso completo y funcional que incluye:

- **Availability Basics** - Conceptos fundamentales de disponibilidad y nines
- **High Availability** - Patrones de redundancia y failover
- **Monitoring & Observability** - Métricas, alertas y dashboards
- **Practical Simulations** - Simulaciones realistas de sistemas

## 📚 ¿Qué Aprenderás?

### Conceptos Teóricos Fundamentales
- **Availability**: Probabilidad de que un servicio esté funcionando en cualquier momento
- **Nines**: Medición de disponibilidad (99%, 99.9%, 99.99%, etc.)
- **Uptime vs Downtime**: Tiempo de funcionamiento vs tiempo de inactividad
- **SLA/SLO**: Acuerdos de nivel de servicio y objetivos
- **Redundancy**: Duplicación de componentes para mayor confiabilidad

### Implementación Práctica
- Cálculo de downtime anual basado en nines
- Simulación de servicios con diferentes niveles de availability
- Patrones de High Availability (load balancing, circuit breakers)
- Sistemas de monitoreo en tiempo real
- Alertas inteligentes y dashboards interactivos

## 🎓 Contexto del Curso

Este proyecto forma parte del módulo de **Availability y Reliability** dentro del curso "Systems Design Fundamentals" de SkillUp Academy. Los estudiantes aprenderán:

1. **Fundamentos de Availability**: Qué es y cómo se mide la disponibilidad
2. **Patrones de HA**: Redundancia, failover, load balancing
3. **Monitoreo**: Métricas, alertas, observabilidad
4. **Impacto Financiero**: Costos del downtime y ROI de la disponibilidad
5. **Mejores Prácticas**: Diseño de sistemas resilientes

## 📚 Estructura del Curso

### Módulo 1: Availability Basics
- **Nines y Porcentajes**: 2 nines (99%) hasta 6 nines (99.9999%)
- **Cálculo de Downtime**: Conversión de nines a horas/minutos anuales
- **Impacto Financiero**: Costos del downtime basado en ingresos
- **Simulaciones**: Comportamiento realista de servicios
- **Comparaciones**: Diferentes niveles de availability

### Módulo 2: High Availability
- **Redundancia**: Múltiples servidores para el mismo servicio
- **Load Balancing**: Round-robin, least-connections, random
- **Circuit Breakers**: Protección contra cascadas de fallos
- **Health Checks**: Monitoreo continuo de servidores
- **Failover**: Cambio automático a servidores saludables

### Módulo 3: Monitoring & Observability
- **Métricas en Tiempo Real**: Uptime, latencia, error rate
- **Sistema de Alertas**: Reglas configurables y notificaciones
- **Dashboards Interactivos**: Visualización de estado del sistema
- **Análisis de Tendencias**: Detección de patrones y cambios
- **Simulación de Incidentes**: Degradación realista del servicio

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 16+ 
- npm o yarn
- Conocimientos básicos de JavaScript (ES6+)

### Instalación

```bash
# Clonar o descargar el proyecto
cd availability-course

# Instalar dependencias
npm install

# Ejecutar el curso completo
npm start
```

### Desarrollo
```bash
# Modo desarrollo con watch
npm run dev

# Ejecutar módulos individuales
npm run example:basic      # Conceptos básicos
npm run example:ha         # High Availability
npm run example:monitoring # Monitoreo

# Linting y formateo
npm run lint
npm run format
```

### Acceso
- **Curso Completo**: `npm start` - Ejecuta todos los módulos con menú interactivo
- **Módulo Individual**: `npm run example:*` - Ejecuta módulos específicos
- **Modo Desarrollo**: `npm run dev` - Con hot reload

## 📖 Cómo Usar el Curso

### Ejecución Completa
```bash
npm start
```
Ejecuta el menú interactivo donde puedes navegar entre todos los módulos.

### Ejecución por Módulo
```bash
# Conceptos básicos de availability
npm run example:basic

# Patrones de High Availability
npm run example:ha

# Sistema de monitoreo
npm run example:monitoring
```

### Ejemplos Individuales
Cada módulo contiene clases y funciones que puedes importar:

```javascript
import { AvailabilityCalculator } from './src/availability-basics.js';
import { HighAvailabilitySimulator } from './src/high-availability.js';
import { MonitoringSimulator } from './src/monitoring.js';

// Calcular downtime para 4 nines
const calculator = new AvailabilityCalculator();
const result = calculator.calculateDowntime(4);
console.log(`4 nines = ${result.downtimeHours} horas de downtime anual`);

// Simular sistema HA
const simulator = new HighAvailabilitySimulator();
simulator.setupScenario();
await simulator.simulateTraffic(100);
```

## 🏗️ Estructura del Proyecto

```
availability-course/
├── src/
│   ├── index.js                    # Punto de entrada principal con menú
│   ├── availability-basics.js      # Módulo 1: Conceptos básicos
│   ├── high-availability.js        # Módulo 2: Patrones HA
│   └── monitoring.js               # Módulo 3: Monitoreo y alertas
├── tests/                          # Tests automatizados (futuro)
├── package.json                    # Configuración del proyecto
├── .gitignore                      # Archivos a ignorar en Git
└── README.md                       # Este archivo
```

## 📖 Conceptos Explicados

### 1. Availability y Nines

**Availability**:
- Probabilidad de que un servicio esté funcionando
- Se mide en porcentajes (99%, 99.9%, etc.)
- Se expresa comúnmente en "nines" (2 nines = 99%)

**Nines y Downtime**:
- 2 nines (99%): 87.7 horas de downtime anual
- 3 nines (99.9%): 8.8 horas de downtime anual
- 4 nines (99.99%): 52.6 minutos de downtime anual
- 5 nines (99.999%): 5.3 minutos de downtime anual

### 2. High Availability Patterns

**Redundancia**:
- Múltiples instancias del mismo servicio
- Eliminación de puntos únicos de fallo
- Distribución geográfica de componentes

**Load Balancing**:
- Distribución de carga entre servidores
- Estrategias: round-robin, least-connections, random
- Health checks para detectar servidores fallidos

**Circuit Breakers**:
- Protección contra cascadas de fallos
- Estados: CLOSED, OPEN, HALF_OPEN
- Recuperación automática del servicio

### 3. Monitoring y Observabilidad

**Métricas Clave**:
- **Uptime**: Porcentaje de tiempo funcionando
- **Response Time**: Latencia de las respuestas
- **Error Rate**: Porcentaje de requests fallidas
- **Throughput**: Requests por segundo

**Alertas Inteligentes**:
- Reglas basadas en umbrales
- Niveles de severidad (info, warning, critical)
- Notificaciones en tiempo real

**Dashboards**:
- Visualización de métricas en tiempo real
- Estado general del sistema
- Tendencias y análisis histórico

## 🛠️ Tecnologías Utilizadas

- **Node.js**: Runtime de JavaScript
- **ES6 Modules**: Sistema de módulos moderno
- **Chalk**: Colores en consola para mejor UX
- **CLI Table**: Tablas para visualización de datos
- **Readline**: Interfaz interactiva de usuario

## 🎓 Ejercicios Prácticos del Curso

### Nivel Básico
1. **Explora los Nines**: Ejecuta el módulo básico y observa las diferencias entre 2-6 nines
2. **Calcula Impacto Financiero**: Modifica los ingresos por hora y observa el costo del downtime
3. **Simula Servicios**: Cambia las tasas de fallo y observa el comportamiento

### Nivel Intermedio
4. **Sistema de Load Balancing**: Implementa tu propia estrategia de balanceo que:
   - Considere la latencia de cada servidor
   - Implemente weighted round-robin
   - Maneje servidores con diferentes capacidades

5. **Sistema de Alertas Avanzado**: Crea un sistema que:
   - Detecte patrones anómalos en las métricas
   - Implemente alertas basadas en tendencias
   - Tenga diferentes canales de notificación

6. **Simulador de Incidentes**: Diseña un sistema que:
   - Simule diferentes tipos de fallos (hardware, software, red)
   - Implemente recuperación gradual
   - Muestre el impacto en diferentes métricas

### Nivel Avanzado
7. **Sistema de Auto-scaling**: Implementa un sistema que:
   - Escale automáticamente basado en métricas
   - Implemente políticas de scale-up y scale-down
   - Maneje el tráfico de manera inteligente

8. **Monitoreo Distribuido**: Crea un sistema que:
   - Agregue métricas de múltiples nodos
   - Implemente correlación de eventos
   - Detecte problemas en cascada

9. **Sistema de Disaster Recovery**: Diseña un sistema que:
   - Implemente backup automático de configuraciones
   - Maneje failover entre regiones
   - Simule escenarios de desastre

## 🎯 Objetivos de Aprendizaje

Al completar este proyecto, los estudiantes de SkillUp Academy habrán:

- ✅ Comprendido los fundamentos de availability y nines
- ✅ Calculado el impacto financiero del downtime
- ✅ Implementado patrones de High Availability
- ✅ Diseñado sistemas de monitoreo efectivos
- ✅ Aplicado mejores prácticas de observabilidad
- ✅ Simulado escenarios realistas de sistemas
- ✅ Practicado el diseño de sistemas resilientes

## 🔧 Comandos Disponibles

```bash
npm start                    # Ejecutar curso completo con menú interactivo
npm run dev                  # Modo desarrollo con watch
npm run example:basic        # Módulo 1: Conceptos básicos
npm run example:ha          # Módulo 2: High Availability
npm run example:monitoring  # Módulo 3: Monitoreo
npm run lint                # Verificar código con ESLint
npm run format              # Formatear código con Prettier
npm test                    # Ejecutar tests (futuro)
```

## 📈 Métricas y Monitoreo

El curso incluye ejemplos de:
- **Cálculo de Availability**: Conversión entre nines y downtime
- **Simulaciones Realistas**: Comportamiento de servicios con fallos
- **Dashboards en Tiempo Real**: Métricas actualizadas cada 5 segundos
- **Alertas Inteligentes**: Notificaciones basadas en umbrales
- **Análisis de Tendencias**: Detección de patrones en los datos

## 📚 Recursos Adicionales del Curso

- **Google SRE Book**: https://sre.google/sre-book/
- **AWS Well-Architected Framework**: https://aws.amazon.com/architecture/well-architected/
- **Site Reliability Engineering**: https://sre.google/
- **High Availability Patterns**: https://docs.microsoft.com/en-us/azure/architecture/patterns/
- **Monitoring Best Practices**: https://prometheus.io/docs/practices/

## 🤝 Contribuciones

Este es un proyecto educativo de SkillUp Academy. Las contribuciones son bienvenidas:
- Reporta bugs o problemas
- Sugiere mejoras o nuevas funcionalidades
- Añade más ejemplos o simulaciones
- Mejora la documentación existente

## 📄 Licencia

MIT License - Ver archivo LICENSE para más detalles.

---

**¡Bienvenido al curso Systems Design Fundamentals de SkillUp Academy!** 🚀  
**Instructor: Cristian Mendoza**

> 💡 **Tip**: Comienza con el módulo de conceptos básicos para entender los fundamentos, luego explora los patrones de High Availability, y finalmente sumérgete en el monitoreo y observabilidad.
