const Item = require('../models/itemModel');

const createItem = async (itemData) => {
    const newItem = new Item(itemData);
    return await newItem.save();
};

const getItems = async () => {
    return await Item.find();
};

const getItemById = async (id) => {
    return await Item.findById(id);
};

const updateItem = async (id, itemData) => {
    return await Item.findByIdAndUpdate(id, itemData, { new: true });
};

const deleteItem = async (id) => {
    return await Item.findByIdAndDelete(id);
};

module.exports = {
    createItem,
    getItems,
    getItemById,
    updateItem,
    deleteItem
};