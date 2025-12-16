export type Guitar = {
    id : number 
    name: string
    image : string 
    description : string
    price: number
}

export type CartItem = Guitar & {
    quantity: number
}


// ejemplo de las herencias
// export type CartItem = Guitar & {}

// ejemplo con uso de interfaz
// export interface CartItem extends Guitar {}

// ejemplo de utility type
// caso con Pick
// export type CartItem2 = Pick<Guitar, 'id'| 'name'| 'price'>& {
//     quantity: number
// }