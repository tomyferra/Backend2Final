import BaseRepository from "./base-repository.js";
import { cartDao } from "../daos/cart-dao.js";

class CartRepository extends BaseRepository {
    constructor(dao) {
        super(dao)
    }

}

export const cartRepository = new CartRepository(cartDao);