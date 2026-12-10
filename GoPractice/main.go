package main 

import "fmt"

var status = "active" // Declares a package-level variable. Can be used anywhere in the package.


func change(arr [3]int) {
	arr[0] = 100
	fmt.Println("Inside change function:", arr)
}

func main() {
	arr := [3]int{10, 20, 30}

	change(arr)

	fmt.Println(arr)
}

// Arrays are passed by values

// func main() {
// 	fmt.Println("Hello, World!")

// 	age := 24  // Declares a new variable.Can only be used inside functions.
// 	var name string = "Jugal"
// 	var isStudent bool = true
// 	salary := 50000

// 	arr := []int{1, 2, 3, 4, 5} // Declares an array of integers. This is a slice, which is a dynamically-sized array.
// 	var arr2 = [5]int{7,8,9,10,11} // Declares an array of integers with a fixed size of 5.

// 	// arr2[6] = 12 // This will cause a runtime error because the index is out of bounds. The valid indices are 0 to 4.
// 	// arr[5] = 6 // This will also cause a runtime error because the index is out of bounds. The valid indices are 0 to 4.

// 	arr = append(arr, 6)
    
// 	var address string
// 	position := ""

// 	const pi = 3.14 // Declares a constant. Its value cannot be changed.
    
// 	fmt.Println("Array:", arr)
// 	fmt.Println("Array2:", arr2[0], arr2[1], arr2[2], arr2[3], arr2[4]) // Accessing elements of the array using index.
// 	fmt.Println("Name:", name)
// 	fmt.Println("Age:", age)
// 	fmt.Println("Is Student:", isStudent)
// 	fmt.Println("Salary:", salary)
// 	fmt.Println("Pi:", pi)
// 	fmt.Println("Status:", status)

// 	fmt.Scan(&position)
// 	fmt.Scan(&address)

// 	age = 25 // reassigning the value of age
	
// }

// If a package is named main, it is an executable program.
// Go compiles all files having package main together into a single executable.

// func main() → tells Go "start execution here."


// Go is statically typed, meaning every variable has a type known at compile time.

// data types in Go:
// 1. int	
// 2. float32, float64
// 3. string   for string "A"
// 4. bool
// 5. complex64, complex128
// 6. byte (alias for uint8)
// 7. rune (alias for int32)  for letter := 'A'
