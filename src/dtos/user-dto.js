export default class UserDTO {
    constructor(user) {
        if (!user) {
            throw new Error("No user data provided to UserDTO");
        }
        this.id = user._id || user.id;
        this.first_name = user.first_name;
        this.last_name = user.last_name;
        this.email = user.email;
        this.role = user.role;
        this.pedidos = user.pedidos;
        this.cart = user.cart;
    }
}
