import { pets } from "../data/pets.js";
//! when /:id params exists on a GET request made by the client
// more specific about req < this'll have an object , where id -> string
export function getDataBYPathParams(req, 
// * Res could either be found Object same as type Pet object or,
// * sending res as {object with msg property}
res) {
    const { id } = req.params;
    // console.log(id)☑️
    // as params are str --> parse to convert into number🔢
    // the found match would be the same Pet type Object✅
    // or if match does not exists --> it could be returned undefined❌
    const match = pets.find(
    // as find return true --> if condition passed --> gave it type bool☑️
    (pet) => pet.id === JSON.parse(id));
    // if there is no match❌
    if (!match) {
        res.status(404).json({ message: "no pet found with this id!" });
        return;
    }
    // if found match with client typed-in Id --> send response✅
    res.json(match);
}
