// const { create, update } = require('../repositories/user.repository');   TODO: 261214 felesleges import... 
const userService = require('../services/user.service');

module.exports = {

    list: async (req, res) => {
        res.json(await userService.getAll());
    },
    get: async (req, res) => {
        res.json(await userService.getById(req.params.id));
    },
    create: async (req, res) => {
        res.status(201).json(await userService.create(req.body));
    },
    update: async (req, res) => {
        res.json(await userService.update(req.params.id, req.body, req.user));
    },
    remove: async (req, res) => {
        await userService.remove(req.params.id, req.user);   // TODO:261214 felcseréltem a két sort, kiment a 204-minden 
        // esetben utána pedig hibára futtot. Így a helyes! 
        res.status(204).end();  // TODO: 261214 .json() nem kell.... törlésnél nem küldünk jsont

    },
    setRoles: async (req, res) => {
        res.json(await userService.setRoles(req.params.id, req.body.roles, req.user));
    }
}