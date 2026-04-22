export type CodeExample = {
  id: string
  title: string
  description: string
  language: string
  langLabel: string
  icon: string
  color: string
  code: string
  tags: string[]
}

export const codeExamples: CodeExample[] = [
  {
    id: 'py-fibonacci',
    title: 'Fibonacci en Python',
    description: 'Secuencia de Fibonacci usando generador.',
    language: 'python', langLabel: 'Python', icon: '🐍', color: '#3b82f6',
    tags: ['generadores', 'funciones', 'matemáticas'],
    code: `def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

print("Primeros 10 números de Fibonacci:")
for num in fibonacci(10):
    print(num, end=" ")
print()`,
  },
  {
    id: 'py-decorator',
    title: 'Decoradores en Python',
    description: 'Patrón decorador para medir tiempo de ejecución.',
    language: 'python', langLabel: 'Python', icon: '🐍', color: '#3b82f6',
    tags: ['decoradores', 'funciones', 'patrones'],
    code: `import time

def medir_tiempo(func):
    def wrapper(*args, **kwargs):
        inicio = time.time()
        resultado = func(*args, **kwargs)
        fin = time.time()
        print(f"{func.__name__} tardó {fin-inicio:.4f}s")
        return resultado
    return wrapper

@medir_tiempo
def suma_grande(n):
    return sum(range(n))

resultado = suma_grande(1_000_000)
print(f"Resultado: {resultado}")`,
  },
  {
    id: 'py-list-comp',
    title: 'Comprensión de Listas',
    description: 'Filtrado y transformación de datos pythónico.',
    language: 'python', langLabel: 'Python', icon: '🐍', color: '#3b82f6',
    tags: ['listas', 'filtros', 'funcional'],
    code: `# Números pares al cuadrado
cuadrados_pares = [x**2 for x in range(20) if x % 2 == 0]
print("Cuadrados de pares:", cuadrados_pares)

# Matriz transpuesta
matriz = [[1,2,3],[4,5,6],[7,8,9]]
transpuesta = [[fila[i] for fila in matriz] for i in range(3)]
print("Transpuesta:", transpuesta)

# Aplanar lista de listas
anidada = [[1,2],[3,4],[5,6]]
plana = [x for sub in anidada for x in sub]
print("Plana:", plana)`,
  },
  {
    id: 'js-promises',
    title: 'Promesas encadenadas JS',
    description: 'Manejo avanzado de asincronía con Promise.all.',
    language: 'javascript', langLabel: 'JavaScript', icon: '⚡', color: '#eab308',
    tags: ['async', 'Promise', 'fetch'],
    code: `const esperar = (ms, valor) =>
  new Promise(res => setTimeout(() => res(valor), ms))

async function main() {
  // Paralelo: más rápido
  const [a, b, c] = await Promise.all([
    esperar(100, "Python"),
    esperar(150, "JavaScript"),
    esperar(80, "Go"),
  ])

  console.log("Resultados paralelos:", [a, b, c])

  // Encadenado
  const resultado = await esperar(50, 10)
    .then(n => n * 2)
    .then(n => n + 5)
  console.log("Encadenado:", resultado)
}

main()`,
  },
  {
    id: 'js-destructure',
    title: 'Desestructuración Avanzada',
    description: 'Patrones modernos de ES6+ para manejar datos.',
    language: 'javascript', langLabel: 'JavaScript', icon: '⚡', color: '#eab308',
    tags: ['ES6', 'destructuring', 'spread'],
    code: `// Desestructuración con renombre y defaults
const { nombre: n = "Anónimo", edad: e = 0, rol: r = "user" } =
  { nombre: "Ana", edad: 25 }

console.log(n, e, r)

// Swap sin variable temporal
let x = 1, y = 2
;[x, y] = [y, x]
console.log("Swap:", x, y)

// Deep destructuring
const { config: { db: { host } } } =
  { config: { db: { host: "localhost" } } }
console.log("Host:", host)`,
  },
  {
    id: 'java-streams',
    title: 'Java Streams API',
    description: 'Procesamiento funcional de colecciones con Streams.',
    language: 'java', langLabel: 'Java', icon: '☕', color: '#f59e0b',
    tags: ['streams', 'lambda', 'funcional'],
    code: `import java.util.*;
import java.util.stream.*;

public class StreamsEjemplo {
    public static void main(String[] args) {
        List<Integer> numeros = Arrays.asList(1,2,3,4,5,6,7,8,9,10);

        // Filtrar, transformar y recoger
        List<Integer> resultado = numeros.stream()
            .filter(n -> n % 2 == 0)
            .map(n -> n * n)
            .collect(Collectors.toList());
        System.out.println("Cuadrados pares: " + resultado);

        // Suma con reduce
        int suma = numeros.stream().reduce(0, Integer::sum);
        System.out.println("Suma: " + suma);

        // Agrupar por par/impar
        Map<Boolean, List<Integer>> grupos = numeros.stream()
            .collect(Collectors.partitioningBy(n -> n % 2 == 0));
        System.out.println("Pares: " + grupos.get(true));
    }
}`,
  },
  {
    id: 'cpp-stl',
    title: 'C++ STL Containers',
    description: 'Uso de vector, map y set de la librería estándar.',
    language: 'cpp', langLabel: 'C++', icon: '⚙️', color: '#ef4444',
    tags: ['STL', 'vector', 'map', 'algoritmos'],
    code: `#include <iostream>
#include <vector>
#include <map>
#include <algorithm>
using namespace std;

int main() {
    // Vector con algoritmos
    vector<int> v = {5, 2, 8, 1, 9, 3};
    sort(v.begin(), v.end());
    cout << "Ordenado: ";
    for(auto x : v) cout << x << " ";
    cout << endl;

    // Map para contar palabras
    map<string, int> frecuencia;
    vector<string> palabras = {"hola","mundo","hola","go","mundo","hola"};
    for(auto& p : palabras) frecuencia[p]++;

    for(auto& [palabra, count] : frecuencia)
        cout << palabra << ": " << count << endl;

    return 0;
}`,
  },
  {
    id: 'go-goroutines',
    title: 'Goroutines y Channels',
    description: 'Concurrencia nativa en Go con goroutines.',
    language: 'go', langLabel: 'Go', icon: '🐹', color: '#10b981',
    tags: ['goroutines', 'channels', 'concurrencia'],
    code: `package main

import (
    "fmt"
    "sync"
)

func worker(id int, jobs <-chan int, results chan<- int, wg *sync.WaitGroup) {
    defer wg.Done()
    for j := range jobs {
        result := j * j
        fmt.Printf("Worker %d: %d² = %d\\n", id, j, result)
        results <- result
    }
}

func main() {
    jobs := make(chan int, 10)
    results := make(chan int, 10)
    var wg sync.WaitGroup

    for w := 1; w <= 3; w++ {
        wg.Add(1)
        go worker(w, jobs, results, &wg)
    }

    for j := 1; j <= 9; j++ {
        jobs <- j
    }
    close(jobs)

    wg.Wait()
    close(results)
}`,
  },
  {
    id: 'rust-ownership',
    title: 'Ownership en Rust',
    description: 'El sistema de ownership que hace a Rust seguro.',
    language: 'rust', langLabel: 'Rust', icon: '🦀', color: '#f97316',
    tags: ['ownership', 'borrowing', 'memoria'],
    code: `fn main() {
    // Ownership y move
    let s1 = String::from("hello");
    let s2 = s1.clone(); // clone para copiar
    println!("s1={}, s2={}", s1, s2);

    // Borrowing con referencias
    let s3 = String::from("world");
    let len = calcular_largo(&s3);
    println!("{} tiene {} caracteres", s3, len);

    // Slice
    let arr = [1, 2, 3, 4, 5];
    let slice = &arr[1..4];
    println!("Slice: {:?}", slice);
}

fn calcular_largo(s: &String) -> usize {
    s.len()
}`,
  },
  {
    id: 'sol-token',
    title: 'Token ERC-20 en Solidity',
    description: 'Crea tu propio token fungible en Ethereum.',
    language: 'sol', langLabel: 'Solidity', icon: '🔗', color: '#06b6d4',
    tags: ['ERC-20', 'token', 'DeFi'],
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MiToken {
    string public name = "CodeLearn Token";
    string public symbol = "CLT";
    uint8 public decimals = 18;
    uint256 public totalSupply;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    constructor(uint256 _supply) {
        totalSupply = _supply * 10**decimals;
        balanceOf[msg.sender] = totalSupply;
    }

    function transfer(address to, uint256 amount) public returns (bool) {
        require(balanceOf[msg.sender] >= amount, "Saldo insuficiente");
        balanceOf[msg.sender] -= amount;
        balanceOf[to] += amount;
        emit Transfer(msg.sender, to, amount);
        return true;
    }
}`,
  },
]

export const videoTutorials = [
  { id: 'v1', title: 'Python para Principiantes', lang: 'Python', icon: '🐍', color: '#3b82f6', duration: '2:34:00', views: '1.2M', level: 'Principiante', embedId: 'rfscVS0vtbw', instructor: 'freeCodeCamp' },
  { id: 'v2', title: 'JavaScript Full Course', lang: 'JavaScript', icon: '⚡', color: '#eab308', duration: '3:26:42', views: '4.5M', level: 'Principiante', embedId: 'PkZNo7MFNFg', instructor: 'freeCodeCamp' },
  { id: 'v3', title: 'Java para Principiantes', lang: 'Java', icon: '☕', color: '#f59e0b', duration: '2:45:00', views: '890K', level: 'Principiante', embedId: 'eIrMbAQSU34', instructor: 'Amigoscode' },
  { id: 'v4', title: 'Machine Learning con Python', lang: 'Python/IA', icon: '🤖', color: '#8b5cf6', duration: '3:01:15', views: '2.1M', level: 'Intermedio', embedId: 'NWONeJKn6kc', instructor: 'freeCodeCamp' },
  { id: 'v5', title: 'Go Programming Language', lang: 'Go', icon: '🐹', color: '#10b981', duration: '1:54:35', views: '650K', level: 'Principiante', embedId: 'yyUHQIec83I', instructor: 'Tech With Tim' },
  { id: 'v6', title: 'Rust para Principiantes', lang: 'Rust', icon: '🦀', color: '#f97316', duration: '2:15:20', views: '480K', level: 'Intermedio', embedId: 'BpPEoZX5l-Q', instructor: 'Fireship' },
  { id: 'v7', title: 'Solidity Smart Contracts', lang: 'Solidity', icon: '🔗', color: '#06b6d4', duration: '2:00:00', views: '720K', level: 'Intermedio', embedId: 'ipwxYa-F1uY', instructor: 'Dapp University' },
  { id: 'v8', title: 'C++ Modern Tutorial', lang: 'C++', icon: '⚙️', color: '#ef4444', duration: '4:11:00', views: '1.8M', level: 'Avanzado', embedId: 'vLnPwxZdW4Y', instructor: 'freeCodeCamp' },
  { id: 'v9', title: 'Jupyter Notebooks & Pandas', lang: 'Jupyter', icon: '📓', color: '#f97316', duration: '1:30:00', views: '540K', level: 'Principiante', embedId: 'inN8seMm7UI', instructor: 'Keith Galli' },
  { id: 'v10', title: 'TypeScript Full Course', lang: 'TypeScript', icon: '🔷', color: '#3b82f6', duration: '3:00:00', views: '1.1M', level: 'Intermedio', embedId: 'BwuLxPii0qU', instructor: 'Traversy Media' },
  { id: 'v11', title: 'Blockchain Technology Explained', lang: 'Blockchain', icon: '⛓️', color: '#a855f7', duration: '1:45:00', views: '920K', level: 'Principiante', embedId: 'SSo_EIwHSd4', instructor: 'Simply Explained' },
  { id: 'v12', title: 'Deep Learning con TensorFlow', lang: 'IA/DL', icon: '🧠', color: '#ec4899', duration: '2:50:00', views: '1.5M', level: 'Avanzado', embedId: 'tPYj3fFJGjk', instructor: 'freeCodeCamp' },
]
