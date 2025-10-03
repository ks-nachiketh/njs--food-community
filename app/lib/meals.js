import fs from 'node:fs';

import sql from 'better-sqlite3';
import slugify from 'slugify';
import xss from 'xss';

const db = sql('meals.db');

export async function getMeals() {

    // run for pushing data

    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Example for handling error 
    // Error details in error page 
    // throw new Error("Loading meals Failed")

    // all for fetching data
    return db.prepare('SELECT * FROM meals').all()

}


export function getMeal(slug) {

    // await new Promise((resolve) => setTimeout(resolve, 2000));

    // To get value based on single value
    return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);

}

export async function saveMeal(meal) {

    meal.slug = slugify(meal.title, { lower: true })
    meal.instructions = xss(meal.instructions)

    const extension = meal.image.name.split('.').pop();
    const fileName = `${meal.slug}.${extension}`

    const stream = fs.createWriteStream(`public/images/${fileName}`)
    const bufferedImage = await meal.image.arrayBuffer();
    stream.write(Buffer.from(bufferedImage), (error) => {
        if (error) {
            throw new Error('Saving image failed!')
        }
    });

    meal.image = `/images/${fileName}`


    // Save it to database
    db.prepare(`
            INSERT INTO meals
            (title, summary, instructions, creator, creator_email, image, slug)
            VALUES (
                @title,
                @summary,
                @instructions,
                @creator,
                @creator_email,
                @image,
                @slug
            )
        `).run(meal);

}