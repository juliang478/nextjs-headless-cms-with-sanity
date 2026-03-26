import { type SanityDocument } from "next/sanity";

import { client } from "@/sanity/client";

const RECIPES_QUERY = `*[ _type == "recipe"]{ 
  _id, 
  title,
  description,
  ingredients,
  instructions,
  prepTime,
  cookTime,
  servings,
  tags}`;

const options = {
  next: {
    revalidate: 60,
  },
};

export default async function Home() {
  const recipes = await client.fetch<SanityDocument[]>(RECIPES_QUERY, options);
  
  return (
    recipes.map((recipe) => (
      <div key={recipe._id}>
        <h2>{recipe.title}</h2>
        <p>{recipe.description}</p>
        <ul>
          {recipe.ingredients?.map((ingredient: string, index: number) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
        <ol>
          {recipe.instructions?.map((step: { stepNumber: number; instruction: string }) => (
            <li key={step.stepNumber}>{step.stepNumber}. {step.instruction}</li>
          ))}
        </ol>
      </div>
    ))
  );
}
