import {Cart} from '../Models/cart.js';

// add to cart

export const addToCart = async(req, res) => {
    const {productId, title, price, quantity} = req.body;

    const userId = req.user;

    let cart = await Cart.findOne({userId});

    if (!cart) {
        cart = new Cart({userId, items: []});
    }

    const itemIndex = cart.items.findIndex(
        (item)=>item.productId.toString() === productId
    )
    if(itemIndex > -1){
        cart.items[itemIndex].quantity += quantity;
        cart.items[itemIndex].price += price * quantity;


    }
    else {
        cart.items.push({productId, title, price, quantity});
    }
    await cart.save();
    res.json({
        success: true,
        message: "Item added to cart",
        cart,
    })
};

// get user cart

export const userCart = async(req, res) => {
    const userId = req.user;

    let cart = await Cart.findOne({userId})
    if(!cart) {
        return res.status(404).json({message: "Cart not found"});
    }

    res.json({
        message: "User cart fetched successfully",
        success: true,
        cart
    });
};

// remove product from cart

export const removeProductFromCart = async(req, res) => {
    const productId = req.params.productId;
    const userId = req.user;

    let cart = await Cart.findOne({userId})
    if(!cart) {
        return res.status(404).json({message: "Cart not found"});
    }

    cart.items = cart.items.filter((item)=>item.productId.toString() !== productId);

    await cart.save();
    res.json({
        success: true,
        message: "Product removed from cart",
        cart
    });
}

// clear cart
export const clearCart = async(req, res) => {
    const userId = req.user;

    let cart = await Cart.findOne({userId})
    if(!cart) {
        cart = new Cart({items:[]});
    }else{
        cart.items = [];
    }

    await cart.save();

    res.json({
        success: true,
        message: "Cart cleared successfully",
        cart
    });
}

// decrese quantity of product in cart

export const decreaseProductQuantity = async(req, res) => {
    const {productId, quantity} = req.body;

    const userId = req.user;

    let cart = await Cart.findOne({userId});

    if (!cart) {
        cart = new Cart({userId, items: []});
    }

    const itemIndex = cart.items.findIndex(
        (item)=>item.productId.toString() === productId
    )
    if(itemIndex > -1){
       const item = cart.items[itemIndex];

       if(item.quantity > quantity){
        const pricePerUnit = item.price / item.quantity;

        item.quantity -= quantity;
        item.price -= pricePerUnit * quantity;
       }else{
        cart.items.splice(itemIndex, 1)
       }

    }
    else {
        return res.status(404).json({message: "Product not found in cart"});
    }
    await cart.save();
    res.json({
        success: true,
        message: "Item quantity decresed from cart",
        cart,
    })
}