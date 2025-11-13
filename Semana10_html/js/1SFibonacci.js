class ejerciciosNumeros{
/*                                1
Serie de Fibonacci de un objeto número
Descripción:
Generar los primeros n términos de la serie de Fibonacci, donde n está almacenado en el
atributo numero.
Entrada:
objeto = {"numero": 8}Proceso:
    1. Tomar objeto["numero"].
    2. Iniciar con 0 y 1.
    3. Cada nuevo valor se calcula: nuevo = anterior + actual.
    4. Repetir hasta obtener n términos.
    Ejemplo paso a paso:
    0, 1 → 1
    1, 1 → 2
    1, 2 → 3
    2, 3 → 5
    3, 5 → 8
Salida:
Serie de Fibonacci (8 términos): 0, 1, 1, 2, 3, 5, 8, 13  */
fibonacci(n){
    resulfibonacci = ""
    let a = 0, b=1,c=0
    if(n===1){
        resulfibonacci += a + ", "
    }else{if(n===2 || n>2){
        resulfibonacci += a + ", "
        resulfibonacci += b + ", "
    }}
    for(let i=3; i<=n;i++){
        c=a+b
        resulfibonacci += c + ", "
        a=b
        b=c
    }
}
/*--------------------------------------------------------------------------------------------------
                                   2
Divisores de un número (objeto)
Descripción:
Mostrar todos los divisores del atributo numero.
Entrada:
objeto = {"numero": 12}
Proceso:
    1. Recorrer del 1 al número.
    2. Si numero % i == 0, agregarlo a la lista de divisores.
Salida:
Divisores de 12: 1, 2, 3, 4, 6, 12  */
divisores(n){
    divi=[]
    sumaDivi=0
    for(let i=1; i<=n; i++){
        if (n % i ===0){
            divi.push(i);
                sumaDivi+=i
        }
    }
}
/*----------------------------------------------------------------------------------------------------
                                   3
Suma de los divisores de un número
Descripción:
Calcular la suma total de los divisores positivos del atributo numero.
Entrada:
objeto = {"numero": 12}
Proceso:
    1. Buscar los divisores de numero.
    2. Sumar todos los divisores encontrados.
Ejemplo:
1 + 2 + 3 + 4 + 6 + 12 = 28
Salida:
Suma de divisores: 28 */
sumadivisores(n){
    this.divisores(n)
}
/*------------------------------------------------------------------------------------------------------
                                    4
 Verificar si el número de un objeto es perfecto
 Descripción:
 Comprobar si el atributo numero es perfecto.
 Entrada:
 objeto = {"numero": 6}Proceso:
    1. Calcular los divisores de numero (sin incluirlo).
    2. Sumar esos divisores.
    3. Si la suma es igual al número, es perfecto.
    Ejemplo:
    1 + 2 + 3 = 6 → Perfecto
Salida:
El número 6 es perfecto */
numPerfecto(n){
    this.sumadivisores(n)
    numP =sumaDivi-n
    if(numP===n){
        numerosPerfecto.push(n)
    }
}
/*-----------------------------------------------------------------------------------------------------
                                    5
Verificar si el número es primo
Descripción:
Determinar si el atributo numero solo tiene dos divisores: 1 y él mismo.
Entrada:
objeto = {"numero": 11}
Proceso:
    1. Recorrer desde 2 hasta numero - 1.
    2. Si algún valor divide exactamente, no es primo.
Salida:
El número 11 es primo.  */
numPrimo(n){
    this.divisores(n)
    if(divi.length===2){
        numerosPrimos.push(n)
    }
}
/*----------------------------------------------------------------------------------------------------
                                    6
Invertir los dígitos de un número
Descripción:
Mostrar el número invertido.
Entrada:
objeto = {"numero": 1234}
Proceso:
    1. Tomar el último dígito con % 10.
    2. Formar el nuevo número multiplicando por 10 y sumando.
    3. Dividir entre 10 hasta llegar a 0.
Ejemplo:
1234 → 4 → 43 → 432 → 4321
Salida:
Número invertido: 4321  */
invertirNumero(n){
    digito=0
    invertido=0
    while (n>0){
        let residuo = n % 10
        invertido = invertido * 10 + residuo
        n = parseInt(n/10)
            digito++;   
    }
}
/*----------------------------------------------------------------------------------------------------
                                    7
Contar dígitos de un número
Descripción:
Determinar cuántos dígitos tiene el atributo numero.
Entrada:
objeto = {"numero": 9876}
Proceso:
    1. Mientras el número sea mayor a 0, dividir entre 10.
    2. Aumentar un contador en cada paso.
Salida:
El número 9876 tiene 4 dígitos.  */
contardíjitos(n){
    this.invertirNumero(n)
}
/*---------------------------------------------------------------------------------------------------
                                    8
Factorial de un número
Descripción:
Calcular el factorial del atributo numero.
Entrada:
objeto = {"numero": 5}
Proceso:
    1. Iniciar fact = 1.
    2. Multiplicar fact = fact × i desde 1 hasta numero.
Ejemplo:5! = 5 × 4 × 3 × 2 × 1 = 120
Salida:
Factorial de 5 = 120  */
factorial(n){
    resul=n
    for(let i=n-1; i>0 ; i--){
        resul *= i
    }
}
/*------------------------------------------------------------------------------------------------------
                                    9
Sumas sucesivas
Descripción:
Realizar sumas repetidas entre el atributo numero y veces.
Entrada:
objeto = {"numero": 3, "veces": 4}
Proceso:
    1. Sumar el número tantas veces como indique veces.
    2. Acumular el resultado total.
Ejemplo:
3 + 3 + 3 + 3 = 12
Salida:
Resultado: 12  */
sumaSucesiva(n1, n2){
    sumaS=0
    for(let i=0; i<n2; i++){
        sumaS += n1    
    }
}
/*-------------------------------------------------------------------------------------------------------
                                    10
Restas sucesivas
Descripción:
Restar un número (numero2) repetidamente al atributo numero hasta llegar a 0 o menos.
Entrada:
objeto = {"numero": 15, "numero2": 4}
Proceso:
    1. Mientras el número sea mayor que 0, restar numero2.
    2. Mostrar el resultado final.
Ejemplo:15 − 4 − 4 − 4 = 3
Salida:
Resultado final: 3  */
restaSucesiva(n1, n2){
    restaS=n1
    for(let i=0; i<=n1; i++){
        if(restaS-n2 > 0 ){
            restaS -= n2
        }
    }
}
/*----------------------------------------------------------------------------------------------------------------------
                                     11
Serie de Fibonacci para varios objetos
Entrada:
numeros = [{"numero": 5}, {"numero": 8}, {"numero": 10}]
Proceso:
    • Para cada objeto, generar la serie de Fibonacci hasta numero.
Salida:
5 → 0, 1, 1, 2, 3
8 → 0, 1, 1, 2, 3, 5, 8, 13
10 → 0, 1, 1, 2, 3, 5, 8, 13, 21, 34  */
serieFibonacci(n){
    for(let i=0; i<n.length; i++){
        this.fibonacci(n[i])
        console.log(`${n[i]} -> ${resulfibonacci}`)
    }
}
/*----------------------------------------------------------------------------------------------------------------------
                                      12
Divisores de varios objetos
Entrada:
numeros = [{"numero": 6}, {"numero": 10}, {"numero": 15}]
Proceso:
    • Para cada objeto, calcular sus divisores.
Salida:
6 → 1, 2, 3, 6
10 → 1, 2, 5, 10
15 → 1, 3, 5, 15  */
serieDivisores(n){
    for(let i=0; i<n.length; i++){
        this.divisores(n[i])
        console.log(`${n[i]} -> ${divi}`)
    }
    
}
/*----------------------------------------------------------------------------------------------------------------------
                                      13
Suma de divisores de varios objetos
Entrada:
numeros = [{"numero": 6}, {"numero": 12}, {"numero": 28}]
Proceso:
    • Calcular y sumar los divisores para cada objeto.
Salida:
6 → 12
12 → 28
28 → 5   */
serieSumaDivisores(n){
    for(let i=0; i<n.length; i++){
        this.sumadivisores(n[i])
        console.log(`${n[i]} -> ${sumaDivi}`)
    }
}
/*----------------------------------------------------------------------------------------------------------------------
                                      14
Detectar números perfectos
Entrada:
numeros = [{"numero": 6}, {"numero": 10}, {"numero": 28}, {"numero": 30}]
Proceso:
    • Comparar cada numero con la suma de sus divisores.
Salida:
Números perfectos: 6, 28  */
serieNumPerfecto(n){
    for(let i=0; i<n.length; i++){
        this.numPerfecto(n[i])
    }
}
/*----------------------------------------------------------------------------------------------------------------------
                                      15
Números primos en una lista de objetos
Entrada:
numeros = [{"numero": 5}, {"numero": 6}, {"numero": 7}, {"numero": 8}, {"numero": 11}]
Proceso:
    • Para cada numero, verificar si tiene solo dos divisores.
Salida:
Primos: 5, 7, 11   */
serieNumPrimo(n){
    for(let i=0; i<n.length; i++){
        this.numPrimo(n[i])
    }
}
/*----------------------------------------------------------------------------------------------------------------------
                                    16
Invertir los números de varios objetos
Entrada:
numeros = [{"numero": 123}, {"numero": 456}, {"numero": 780}]
Proceso:
    • Extraer los dígitos y mostrarlos en orden inverso.
Salida:
123 → 321
456 → 654
780 → 87 */
serieInvertirNumero(n){
    for(let i=0; i<n.length; i++){
        this.invertirNumero(n[i])
        console.log(`${n[i]} -> ${invertido}`)
    }
}
/*----------------------------------------------------------------------------------------------------------------------
                                     17
Contar dígitos de varios objetos
Entrada:
numeros = [{"numero": 45}, {"numero": 678}, {"numero": 12345}]
Proceso:
    • Dividir cada número entre 10 y contar las iteraciones.
Salida:
45 → 2 dígitos
678 → 3 dígitos
12345 → 5 dígitos     */
serieContarDigitos(n){
    for(let i=0; i<n.length; i++){
        this.contardíjitos(n[i])
        console.log(`${n[i]} -> ${digito}`)
    }
}
/*-----------------------------------------------------------------------------------------------------------------------
                                    18
Factorial de varios objetos
Entrada:
numeros = [{"numero": 3}, {"numero": 4}, {"numero": 5}]
Proceso:
    • Multiplicar todos los enteros desde 1 hasta numero  
Ejemplo:
5! = 5 × 4 × 3 × 2 × 1 = 120
Salida:
3! = 6
4! = 24
5! = 120*/
serieFactorial(n){
    for(let i=0; i<n.length; i++){
        this.factorial(n[i])
        console.log(`${n[i]} -> ${resul}`)
    }
}
/*-----------------------------------------------------------------------------------------------------------------------
                                   19
Sumas sucesivas en varios objetos
Entrada:
numeros = [{"numero": 2, "veces": 4},{"numero": 3, "veces": 4},{"numero": 4, "veces": 4}]
Proceso:
    • Repetir la suma de cada numero tantas veces como indique veces.
Salida:
2 × 4 = 8
3 × 4 = 12
4 × 4 = 16  */
serieSumaSucesiva(n){
    for(let i=0; i<n.length; i++){
        this.sumaSucesiva(n[i].numero, n[i].veces)
        console.log(`${n[i].numero} X ${n[i].veces} -> ${sumaS}`)
    }
}
/*-----------------------------------------------------------------------------------------------------------------------   
                                    20
Restas sucesivas en varios objetos
Entrada:
numeros = [
    {"numero": 15, "numero2": 4},
    {"numero": 22, "numero2": 4},
    {"numero": 30, "numero2": 4}
    ]
Proceso:
    • Restar numero2 sucesivamente a numero hasta que el resultado sea menor.
Salida:
15 → 3
22 → 2
30 → 2    */
serieRestaSucesiva(n){
    for(let i=0; i<n.length; i++){
        this.restaSucesiva(n[i].numero, n[i].numero2)
        console.log(`${n[i].numero} -> ${restaS}`)
    }
}





}


/*~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */
debugger
let ejer = new ejerciciosNumeros()
    //   ~~~~~~ BLOQUE 1: EJERCICIOS CON OBJETOS IMDIVIDUALES ~~~~~~
    //                  1
let resulfibonacci = ""
    // let fibo = {numero: parseInt(prompt(`Ingrese la cantidad de números de fibonacci que desea ver`))}
    // ejer.fibonacci(fibo.numero)
    // console.log(`Serie de Fibonacci (${fibo.numero} términos): ${resulfibonacci}`)
    //                  2   
let divi=[]
let sumaDivi=0         
    // let nume = {numero: parseInt(prompt(`Ingrese un número para saber sus divisores`))}
    // ejer.divisores(nume.numero)
    // console.log(`Divisores de ${nume.numero}: ${divi}`)
    //                  3
    // let nume = {numero: parseInt(prompt(`Ingrese un número para saber la suma de sus divisores`))}
    // ejer.sumadivisores(nume.numero)
    // console.log(`Suma de divisores: ${sumaDivi}`)
    //                   4
let numerosPerfecto =[]
let numP=0
    // let nume = {numero: parseInt(prompt(`Ingrese un número para saber si es perfecto`))}
    // ejer.numPerfecto(nume.numero)
    // if(nume.numero===numP){
    //     console.log(`El número ${numP} es perfecto`)
    // }else{
    //     console.log(`El número ${numP} no es perfecto`)
    // }
    //                   5
let numerosPrimos =[]   
    // let nume = {numero: parseInt(prompt(`Ingrese le número para ver si es primo`))}
    // ejer.numPrimo(nume.numero)
    // if(divi.length===2){
    //     console.log(`El número ${n} es primo`)
    // }else{
    //     console.log(`El número ${n} no es primo`)
    // }
let invertido=0
let digito=0
    //                   6
    // let nume = {numero: parseInt(prompt(`Ingrese el número a invertir`))}
    // ejer.invertirNumero(nume.numero)
    // console.log(`El ${nume.numero} invertido es: ${invertido}`)
    //                   7
    // let nume = {numero: parseInt(prompt(`Ingrese el número que desea contar sus dígitos`))}
    // ejer.contardíjitos(nume.numero)
    // console.log(`El número ${nume.numero} tiene ${digito} dígitos`)
    //                   8
let resul=0
    // let nume = {numero: parseInt(prompt(`Ingrese el número para sacar su factorial`))}
    // ejer.factorial(nume.numero)
    // console.log(`factorial de ${nume.numero} = ${resul}`)
    //                   9
let sumaS=0
    // let nume = {numero: parseInt(prompt(`Ingrese el número`)), veces: parseInt(prompt(`Ingrese las veces que quiere que se sume`))}
    // ejer.sumaSucesiva(nume.numero, nume.veces)
    // console.log(`${nume.numero} sumar ${nume.veces} veces, es igual a ${sumaS}`)
    //                    10
let restaS=0
    // let nume = {numero: parseInt(prompt(`Ingrese el número`)), veces: parseInt(prompt(`Ingrese las veces que quiere que se reste`))}
    // ejer.restaSucesiva(nume.numero, nume.veces)
    // console.log(`Resultado final: ${restaS}`)

    //     ~~~~~~ BLOQUE 2: COLECCIÓN DE OBJETOS (LISTA DE NÚMEROS) ~~~~~~
    //                    11
    // let nume = []
    // let numv = parseInt(prompt(`Ingrese el número de serie de Fibonacci para varios objetos`))
    // for(let i=0; i<numv; i++){
    //     let numero = parseInt(prompt(`Ingrese el número de serie de Fibonacci ${i+1}`))
    //     nume.push(numero)
    // }
    // ejer.serieFibonacci(nume)
    //                     12
    // let nume = []
    // let numv = parseInt(prompt(`Ingrese el número de serie`))
    // for(let i=0; i<numv; i++){
    //     let numero = parseInt(prompt(`Ingrese el número ${i+1} para encontrar su divisores`))
    //     nume.push(numero)
    // }
    // ejer.serieDivisores(nume)
    //                      13
    // let nume = []
    // let numv = parseInt(prompt(`Ingrese el número de serie`))
    // for(let i=0; i<numv; i++){
    //     let numero = parseInt(prompt(`Ingrese el número ${i+1} para sumar su divisores`))
    //     nume.push(numero)
    // }
    // ejer.serieSumaDivisores(nume)
    //                       14
    // let nume = []
    // let numv = parseInt(prompt(`Ingrese el número de serie`))
    // for(let i=0; i<numv; i++){
    //     let numero = parseInt(prompt(`Ingrese el número ${i+1} para saber si es perfecto`))
    //     nume.push(numero)
    // }
    // ejer.serieNumPerfecto(nume)
    // console.log(`Números perfectos ${numerosPerfecto}`)
    //                       15
    // let nume = []
    // let numv = parseInt(prompt(`Ingrese el número de serie`))
    // for(let i=0; i<numv; i++){
    //     let numero = parseInt(prompt(`Ingrese el número ${i+1} para saber si es primo`))
    //     nume.push(numero)
    // }
    // ejer.serieNumPrimo(nume)
    // console.log(`Primos ${numerosPrimos}`)
    //                       16
    // let nume = []
    // let numv = parseInt(prompt(`Ingrese el número de serie`))
    // for(let i=0; i<numv; i++){
    //     let numero = parseInt(prompt(`Ingrese el número ${i+1} para invertir`))
    //     nume.push(numero)
    // }
    // ejer.serieInvertirNumero(nume)
    //                       17
    // let nume = []
    // let numv = parseInt(prompt(`Ingrese el número de serie`))
    // for(let i=0; i<numv; i++){
    //     let numero = parseInt(prompt(`Ingrese el número ${i+1} para contar sus dígitos`))
    //     nume.push(numero)
    // }
    // ejer.serieContarDigitos(nume)
    //                       18
    // let nume = []
    // let numv = parseInt(prompt(`Ingrese el número de serie`))
    // for(let i=0; i<numv; i++){
    //     let numero = parseInt(prompt(`Ingrese el número ${i+1} para sacar su factorial`))
    //     nume.push(numero)
    // }
    // ejer.serieFactorial(nume)
    //                       19
    // let nume = []
    // let numv = parseInt(prompt(`Ingrese el número de serie`))
    // for(let i=0; i<numv; i++){
    //     nume.push({numero: parseInt(prompt(`Ingrese el número ${i+1}`)), veces: parseInt(prompt(`Ingrese el número de veces que quiere que se sume el número ${i+1}`))})
    // }
    // ejer.serieSumaSucesiva(nume)
    //                       20
    let nume = []
    let numv = parseInt(prompt(`Ingrese el número de serie`))
    for(let i=0; i<numv; i++){
        nume.push({numero: parseInt(prompt(`Ingrese el número ${i+1}`)), numero2: parseInt(prompt(`Ingrese el número de veces que quiere que se reste el número ${i+1}`))})
    }
    ejer.serieRestaSucesiva(nume)