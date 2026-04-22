export type Lesson = {
  id: string
  title: string
  duration: string
  content: string
  code?: string
  language?: string
}

export type Module = {
  id: string
  title: string
  lessons: Lesson[]
}

export type Course = {
  slug: string
  title: string
  description: string
  longDesc: string
  language: string
  level: 'Principiante' | 'Intermedio' | 'Avanzado'
  icon: string
  color: string
  bg: string
  lessons: number
  duration: string
  students: number
  rating: number
  modules: Module[]
  tags: string[]
}

export const courses: Course[] = [
  {
    slug: 'python',
    title: 'Python desde Cero',
    description: 'Aprende el lenguaje más popular para IA, datos y backend.',
    longDesc: 'Python es el lenguaje más versátil del mundo. Desde scripts simples hasta modelos de IA, este curso te lleva desde los fundamentos hasta proyectos reales.',
    language: 'Python',
    level: 'Principiante',
    icon: '🐍',
    color: '#3b82f6',
    bg: 'from-blue-900/40 to-blue-800/20',
    lessons: 42,
    duration: '18h',
    students: 12400,
    rating: 4.9,
    tags: ['variables', 'funciones', 'OOP', 'listas', 'diccionarios', 'archivos'],
    modules: [
      {
        id: 'm1', title: 'Fundamentos',
        lessons: [
          { id: 'l1', title: 'Hola Mundo en Python', duration: '8 min', content: 'Tu primer programa en Python. Aprende a imprimir texto y ejecutar scripts.', code: 'print("¡Hola Mundo!")\nprint("Bienvenido a Python")', language: 'python' },
          { id: 'l2', title: 'Variables y Tipos de Datos', duration: '15 min', content: 'Aprende a declarar variables y los tipos primitivos de Python.', code: 'nombre = "Ana"\nedad = 25\naltura = 1.65\nes_estudiante = True\n\nprint(f"Nombre: {nombre}, Edad: {edad}")\nprint(type(nombre))', language: 'python' },
          { id: 'l3', title: 'Condicionales if/else', duration: '12 min', content: 'Control de flujo con if, elif y else.', code: 'nota = 85\n\nif nota >= 90:\n    print("Excelente")\nelif nota >= 70:\n    print("Bien")\nelse:\n    print("Necesitas mejorar")', language: 'python' },
          { id: 'l4', title: 'Bucles for y while', duration: '18 min', content: 'Repite acciones con bucles.', code: 'frutas = ["manzana", "pera", "uva"]\n\nfor fruta in frutas:\n    print(f"Me gusta: {fruta}")\n\ncontador = 0\nwhile contador < 5:\n    print(f"Contador: {contador}")\n    contador += 1', language: 'python' },
        ]
      },
      {
        id: 'm2', title: 'Funciones y Estructuras',
        lessons: [
          { id: 'l5', title: 'Funciones', duration: '20 min', content: 'Crea funciones reutilizables con parámetros y retorno.', code: 'def saludar(nombre, idioma="es"):\n    if idioma == "es":\n        return f"¡Hola, {nombre}!"\n    return f"Hello, {nombre}!"\n\nprint(saludar("María"))\nprint(saludar("John", "en"))', language: 'python' },
          { id: 'l6', title: 'Listas y Tuplas', duration: '16 min', content: 'Colecciones ordenadas de datos.', code: 'numeros = [3, 1, 4, 1, 5, 9, 2, 6]\nnumeros.sort()\nprint(numeros)\nprint(numeros[0], numeros[-1])\n\ncoordenadas = (10.5, 20.3)\nprint(f"X={coordenadas[0]}, Y={coordenadas[1]}")', language: 'python' },
          { id: 'l7', title: 'Diccionarios', duration: '14 min', content: 'Almacena datos con clave-valor.', code: 'persona = {\n    "nombre": "Carlos",\n    "edad": 30,\n    "habilidades": ["Python", "SQL", "Git"]\n}\n\nfor clave, valor in persona.items():\n    print(f"{clave}: {valor}")', language: 'python' },
        ]
      },
      {
        id: 'm3', title: 'Programación Orientada a Objetos',
        lessons: [
          { id: 'l8', title: 'Clases y Objetos', duration: '25 min', content: 'Crea tus propias clases con atributos y métodos.', code: 'class Animal:\n    def __init__(self, nombre, especie):\n        self.nombre = nombre\n        self.especie = especie\n\n    def hablar(self):\n        return f"{self.nombre} hace un sonido"\n\nclass Perro(Animal):\n    def hablar(self):\n        return f"{self.nombre} dice: ¡Guau!"\n\nmi_perro = Perro("Rex", "Canino")\nprint(mi_perro.hablar())', language: 'python' },
        ]
      }
    ]
  },
  {
    slug: 'java',
    title: 'Java Profesional',
    description: 'El lenguaje empresarial más usado en el mundo.',
    longDesc: 'Java es el pilar del desarrollo empresarial y Android. Aprende POO, estructuras de datos y arquitecturas robustas.',
    language: 'Java',
    level: 'Intermedio',
    icon: '☕',
    color: '#f59e0b',
    bg: 'from-amber-900/40 to-amber-800/20',
    lessons: 38,
    duration: '22h',
    students: 9800,
    rating: 4.8,
    tags: ['OOP', 'Collections', 'Streams', 'Spring', 'Maven'],
    modules: [
      {
        id: 'm1', title: 'Fundamentos Java',
        lessons: [
          { id: 'l1', title: 'Hola Mundo en Java', duration: '10 min', content: 'Primer programa Java, estructura básica de una clase.', code: 'public class HolaMundo {\n    public static void main(String[] args) {\n        System.out.println("¡Hola Mundo desde Java!");\n        System.out.println("Versión Java: " + System.getProperty("java.version"));\n    }\n}', language: 'java' },
          { id: 'l2', title: 'Variables y Tipos Primitivos', duration: '15 min', content: 'int, double, boolean, char y String en Java.', code: 'public class Variables {\n    public static void main(String[] args) {\n        int edad = 25;\n        double salario = 35000.50;\n        boolean activo = true;\n        char inicial = \'A\';\n        String nombre = "Juan";\n        System.out.println(nombre + " tiene " + edad + " años");\n    }\n}', language: 'java' },
          { id: 'l3', title: 'Condicionales y Bucles', duration: '18 min', content: 'if/else, switch, for, while y do-while en Java.', code: 'public class Control {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            if (i % 2 == 0) {\n                System.out.println(i + " es par");\n            } else {\n                System.out.println(i + " es impar");\n            }\n        }\n    }\n}', language: 'java' },
        ]
      },
      {
        id: 'm2', title: 'POO en Java',
        lessons: [
          { id: 'l4', title: 'Clases y Objetos', duration: '30 min', content: 'Encapsulamiento, constructores, getters y setters.', code: 'public class Persona {\n    private String nombre;\n    private int edad;\n\n    public Persona(String nombre, int edad) {\n        this.nombre = nombre;\n        this.edad = edad;\n    }\n\n    public String getNombre() { return nombre; }\n    public int getEdad() { return edad; }\n\n    @Override\n    public String toString() {\n        return "Persona{nombre=\'" + nombre + "\', edad=" + edad + "}";\n    }\n\n    public static void main(String[] args) {\n        Persona p = new Persona("Ana", 28);\n        System.out.println(p);\n    }\n}', language: 'java' },
        ]
      }
    ]
  },
  {
    slug: 'javascript',
    title: 'JavaScript Moderno',
    description: 'El lenguaje del navegador y Node.js. ES6+ y más.',
    longDesc: 'JavaScript es el único lenguaje que corre en navegador y servidor. Domina ES6+, async/await, DOM y frameworks modernos.',
    language: 'JavaScript',
    level: 'Principiante',
    icon: '⚡',
    color: '#eab308',
    bg: 'from-yellow-900/40 to-yellow-800/20',
    lessons: 45,
    duration: '20h',
    students: 18500,
    rating: 4.9,
    tags: ['ES6+', 'async/await', 'DOM', 'Node.js', 'React'],
    modules: [
      {
        id: 'm1', title: 'JS Moderno ES6+',
        lessons: [
          { id: 'l1', title: 'Variables: let, const, var', duration: '10 min', content: 'Diferencias entre var, let y const en JavaScript moderno.', code: 'const nombre = "María"\nlet edad = 22\n\n// Arrow functions\nconst saludar = (n) => `¡Hola ${n}!`\n\n// Template literals\nconsole.log(saludar(nombre))\nconsole.log(`${nombre} tiene ${edad} años`)', language: 'javascript' },
          { id: 'l2', title: 'Destructuring y Spread', duration: '15 min', content: 'Desestructuración de arrays y objetos, operador spread.', code: 'const [a, b, ...resto] = [1, 2, 3, 4, 5]\nconst { nombre, edad, ...otros } = { nombre: "Luis", edad: 30, ciudad: "CDMX" }\n\nconsole.log(a, b, resto)\nconsole.log(nombre, edad, otros)\n\nconst arr1 = [1, 2, 3]\nconst arr2 = [...arr1, 4, 5, 6]\nconsole.log(arr2)', language: 'javascript' },
          { id: 'l3', title: 'Promesas y Async/Await', duration: '22 min', content: 'Manejo de código asíncrono moderno.', code: 'const esperar = (ms) => new Promise(r => setTimeout(r, ms))\n\nasync function obtenerDatos() {\n  console.log("Cargando...")\n  await esperar(500)\n  const datos = { usuario: "Ana", posts: 42 }\n  console.log("Datos:", datos)\n  return datos\n}\n\nobtenerDatos().then(d => console.log("Listo:", d.usuario))', language: 'javascript' },
        ]
      }
    ]
  },
  {
    slug: 'ai-ml',
    title: 'IA y Machine Learning',
    description: 'Entrena modelos de IA con Python, NumPy y TensorFlow.',
    longDesc: 'La IA está cambiando el mundo. Aprende desde regresión lineal hasta redes neuronales con Python y las librerías más populares del sector.',
    language: 'Python',
    level: 'Avanzado',
    icon: '🤖',
    color: '#8b5cf6',
    bg: 'from-purple-900/40 to-purple-800/20',
    lessons: 35,
    duration: '28h',
    students: 8200,
    rating: 4.8,
    tags: ['NumPy', 'Pandas', 'scikit-learn', 'TensorFlow', 'NLP'],
    modules: [
      {
        id: 'm1', title: 'Fundamentos de IA',
        lessons: [
          { id: 'l1', title: 'NumPy: Arrays y Operaciones', duration: '20 min', content: 'La base del cómputo numérico en Python.', code: 'import numpy as np\n\narr = np.array([1, 2, 3, 4, 5])\nprint("Array:", arr)\nprint("Media:", arr.mean())\nprint("Desv. estándar:", arr.std())\n\nmatriz = np.random.rand(3, 3)\nprint("\\nMatriz aleatoria:\\n", matriz)\nprint("Transpuesta:\\n", matriz.T)', language: 'python' },
          { id: 'l2', title: 'Regresión Lineal Simple', duration: '30 min', content: 'Tu primer modelo de ML desde cero.', code: 'import numpy as np\n\n# Datos de entrenamiento\nX = np.array([1, 2, 3, 4, 5])\ny = np.array([2.1, 3.9, 6.2, 7.8, 10.1])\n\n# Calcular pendiente e intercepto\nm = np.cov(X, y)[0,1] / np.var(X)\nb = y.mean() - m * X.mean()\n\nprint(f"y = {m:.2f}x + {b:.2f}")\nfor xi, yi in zip(X, y):\n    pred = m * xi + b\n    print(f"x={xi} → real={yi}, pred={pred:.2f}")', language: 'python' },
        ]
      }
    ]
  },
  {
    slug: 'jupyter',
    title: 'Jupyter Notebooks',
    description: 'Ciencia de datos interactiva con notebooks.',
    longDesc: 'Jupyter Notebook es el entorno favorito de data scientists. Aprende a combinar código, visualizaciones y documentación en un solo lugar.',
    language: 'Python',
    level: 'Principiante',
    icon: '📓',
    color: '#f97316',
    bg: 'from-orange-900/40 to-orange-800/20',
    lessons: 22,
    duration: '10h',
    students: 6500,
    rating: 4.7,
    tags: ['Jupyter', 'Pandas', 'Matplotlib', 'Seaborn', 'análisis'],
    modules: [
      {
        id: 'm1', title: 'Introducción a Jupyter',
        lessons: [
          { id: 'l1', title: 'Celdas de código y markdown', duration: '12 min', content: 'Aprende a crear notebooks con celdas de código y documentación.', code: '# Esto es una celda de código en Jupyter\nimport pandas as pd\nimport numpy as np\n\n# Crear un DataFrame\ndata = {\n    "nombre": ["Ana", "Luis", "María"],\n    "edad": [25, 30, 28],\n    "ciudad": ["Tegucigalpa", "San Pedro", "Comayagua"]\n}\ndf = pd.DataFrame(data)\nprint(df)\nprint("\\nEstadísticas:")\nprint(df.describe())', language: 'python' },
        ]
      }
    ]
  },
  {
    slug: 'solidity',
    title: 'Solidity & Smart Contracts',
    description: 'Programa contratos inteligentes en Ethereum y Polygon.',
    longDesc: 'Solidity es el lenguaje de los smart contracts. Aprende a crear DApps, tokens ERC-20 y NFTs en la blockchain.',
    language: 'Solidity',
    level: 'Intermedio',
    icon: '🔗',
    color: '#06b6d4',
    bg: 'from-cyan-900/40 to-cyan-800/20',
    lessons: 30,
    duration: '20h',
    students: 4300,
    rating: 4.8,
    tags: ['ERC-20', 'ERC-721', 'NFT', 'DeFi', 'Hardhat', 'OpenZeppelin'],
    modules: [
      {
        id: 'm1', title: 'Fundamentos Solidity',
        lessons: [
          { id: 'l1', title: 'Tu primer Smart Contract', duration: '20 min', content: 'Estructura básica de un contrato Solidity.', code: '// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract HolaMundo {\n    string public mensaje;\n    address public propietario;\n\n    constructor() {\n        mensaje = "Hola Mundo Blockchain!";\n        propietario = msg.sender;\n    }\n\n    function setMensaje(string memory _nuevo) public {\n        require(msg.sender == propietario, "Solo el propietario");\n        mensaje = _nuevo;\n    }\n}', language: 'sol' },
        ]
      }
    ]
  },
  {
    slug: 'cpp',
    title: 'C++ Moderno',
    description: 'Rendimiento máximo para sistemas, juegos y embebidos.',
    longDesc: 'C++ es el lenguaje de alto rendimiento usado en motores de juegos, sistemas operativos y software embebido. Domina punteros, templates y C++17.',
    language: 'C++',
    level: 'Avanzado',
    icon: '⚙️',
    color: '#ef4444',
    bg: 'from-red-900/40 to-red-800/20',
    lessons: 40,
    duration: '30h',
    students: 5600,
    rating: 4.7,
    tags: ['punteros', 'templates', 'STL', 'OOP', 'memoria'],
    modules: [
      {
        id: 'm1', title: 'C++ Básico',
        lessons: [
          { id: 'l1', title: 'Hola Mundo C++', duration: '10 min', content: 'Estructura básica de un programa C++.', code: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string nombre = "Mundo";\n    cout << "¡Hola " << nombre << "!" << endl;\n    \n    for(int i = 1; i <= 5; i++) {\n        cout << "Línea " << i << endl;\n    }\n    return 0;\n}', language: 'cpp' },
        ]
      }
    ]
  },
  {
    slug: 'go',
    title: 'Go (Golang)',
    description: 'El lenguaje de Google para backends de alto rendimiento.',
    longDesc: 'Go es simple, rápido y concurrente. Ideal para microservicios, APIs y herramientas de DevOps. Aprende goroutines, channels y el ecosistema Go.',
    language: 'Go',
    level: 'Intermedio',
    icon: '🐹',
    color: '#10b981',
    bg: 'from-emerald-900/40 to-emerald-800/20',
    lessons: 28,
    duration: '16h',
    students: 3800,
    rating: 4.8,
    tags: ['goroutines', 'channels', 'interfaces', 'HTTP', 'concurrencia'],
    modules: [
      {
        id: 'm1', title: 'Fundamentos Go',
        lessons: [
          { id: 'l1', title: 'Hola Mundo en Go', duration: '8 min', content: 'Estructura de un programa Go y el comando run.', code: 'package main\n\nimport (\n    "fmt"\n    "strings"\n)\n\nfunc main() {\n    fmt.Println("¡Hola Mundo desde Go!")\n    \n    lenguajes := []string{"Python", "Java", "Go", "Rust"}\n    for i, lang := range lenguajes {\n        fmt.Printf("%d. %s\\n", i+1, strings.ToUpper(lang))\n    }\n}', language: 'go' },
        ]
      }
    ]
  },
  {
    slug: 'rust',
    title: 'Rust',
    description: 'Seguridad de memoria sin garbage collector. El futuro.',
    longDesc: 'Rust es el lenguaje más amado por 8 años consecutivos. Ofrece seguridad de memoria y rendimiento de C++ sin garbage collector. Ideal para sistemas y WebAssembly.',
    language: 'Rust',
    level: 'Avanzado',
    icon: '🦀',
    color: '#f97316',
    bg: 'from-orange-900/40 to-red-900/20',
    lessons: 32,
    duration: '25h',
    students: 2900,
    rating: 4.9,
    tags: ['ownership', 'borrowing', 'lifetimes', 'async', 'WebAssembly'],
    modules: [
      {
        id: 'm1', title: 'Fundamentos Rust',
        lessons: [
          { id: 'l1', title: 'Hola Mundo en Rust', duration: '12 min', content: 'Tu primer programa Rust y conceptos de ownership.', code: 'fn main() {\n    let mensaje = String::from("¡Hola Mundo desde Rust!");\n    println!("{}", mensaje);\n    \n    let numeros = vec![1, 2, 3, 4, 5];\n    let suma: i32 = numeros.iter().sum();\n    println!("Suma: {}", suma);\n    \n    for (i, n) in numeros.iter().enumerate() {\n        println!("  [{}] = {}", i, n);\n    }\n}', language: 'rust' },
        ]
      }
    ]
  },
]
