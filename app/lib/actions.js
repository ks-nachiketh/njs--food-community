// directive to tell this executes in server  
'use server';

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";
import { revalidatePath } from "next/cache";

function isInvalidTest(text) {
    return !text || text.trim() === ''
}
export async function shareMeal(prevState, formData) {
    const meal = {
        title: formData.get('title'),
        summary: formData.get('summary'),
        instructions: formData.get('instructions'),
        image: formData.get('image'),
        creator: formData.get('name'),
        creator_email: formData.get('email')
    };

    if (
        isInvalidTest(meal.title) ||
        isInvalidTest(meal.instructions) ||
        isInvalidTest(meal.summary) ||
        isInvalidTest(meal.creator) ||
        isInvalidTest(meal.creator_email) ||
        !meal.creator_email.includes('@') ||
        !meal.image || meal.image.size === 0
    ) {
        return {
            message: 'Invalid Input.'
        };
    }


    await saveMeal(meal);

    // Crutial 
    // Because next js is aggressive cacher
    revalidatePath('/meals', 'layout');
    redirect('/meals');
}