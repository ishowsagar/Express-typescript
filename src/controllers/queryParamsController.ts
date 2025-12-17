import express from "express";
import { Request, Response } from "express";
import type { Pet } from "../data/pets.js";
import { pets } from "../data/pets.js";
// @types
type PetQueryParam = {
  species?: string;
  adopted?: "true" | "false";
  minAge?: string;
  maxAge?: string;
};

//! Routes

// ! when client types in - Query Params
export function getDataBYQueryParams(
  req: Request<{}, unknown, {}, PetQueryParam>,
  res: Response<Pet[]>
): void {
  const { species, adopted, minAge, maxAge } = req.query;
  // initializing array with let --> chnages dynamically based on conditions
  let filteredPets: Pet[] = pets;

  // if species queryParam exists
  if (species) {
    filteredPets = filteredPets.filter((pet: Pet): boolean => {
      return pet.species.toLowerCase() === species.toLowerCase();
    });
  }

  // if adopted queryParam exists
  if (adopted) {
    filteredPets = filteredPets.filter((pet: Pet): boolean => {
      return pet.adopted === JSON.parse(adopted);
    });
  }

  // filterPets arr --> pets objects where age is min --> this
  if (minAge) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean =>
        // pets --> whose age is min this & --> more than provided age
        pet.age >= JSON.parse(minAge)
    );
  }

  // filterPets arr --> pets objects where age is max --> to this
  if (maxAge) {
    filteredPets = filteredPets.filter(
      (pet: Pet): boolean =>
        // pets --> whose max age should be this & --> less than provided age
        pet.age <= JSON.parse(maxAge)
    );
  }

  // finally send response of that filetration --> which satisfies specified conditions
  res.json(filteredPets);
}
