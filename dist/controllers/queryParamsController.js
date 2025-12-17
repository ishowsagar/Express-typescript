import { pets } from "../data/pets.js";
//! Routes
// ! when client types in - Query Params
export function getDataBYQueryParams(req, res) {
    const { species, adopted, minAge, maxAge } = req.query;
    // initializing array with let --> chnages dynamically based on conditions
    let filteredPets = pets;
    // if species queryParam exists
    if (species) {
        filteredPets = filteredPets.filter((pet) => {
            return pet.species.toLowerCase() === species.toLowerCase();
        });
    }
    // if adopted queryParam exists
    if (adopted) {
        filteredPets = filteredPets.filter((pet) => {
            return pet.adopted === JSON.parse(adopted);
        });
    }
    // filterPets arr --> pets objects where age is min --> this
    if (minAge) {
        filteredPets = filteredPets.filter((pet) => 
        // pets --> whose age is min this & --> more than provided age
        pet.age >= JSON.parse(minAge));
    }
    // filterPets arr --> pets objects where age is max --> to this
    if (maxAge) {
        filteredPets = filteredPets.filter((pet) => 
        // pets --> whose max age should be this & --> less than provided age
        pet.age <= JSON.parse(maxAge));
    }
    // finally send response of that filetration --> which satisfies specified conditions
    res.json(filteredPets);
}
