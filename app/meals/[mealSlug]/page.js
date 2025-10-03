
import Image from 'next/image'
import classes from './page.module.css'
import { getMeal } from '@/app/lib/meals'
import { notFound } from 'next/navigation';


export async function generateMetadata({params}) {
    const meal = getMeal(params.mealSlug);

    if (!meal){
        notFound()
    }
    return {
        title: meal.title,
        description: meal.summary

    }
}

export default function MealDetailsPage({ params }) {

    // get meald from data base 
    const meal = getMeal(params.mealSlug);
    const instructions = meal?.instructions.replace(/\n/g, '<br>')

    if (!meal) {

        // Goes to closest not found or error or not found page
        notFound();
    }
    return (
        <>
            <header className={classes.header}>
                <div className={classes.image} >
                    <Image src={meal.image} alt={meal.title} fill />
                </div>
                <div className={classes.headerText}>
                    <h1 className={classes.title}>{meal.title}</h1>
                    <p className={classes.creator}>
                        by <a href={`mailto:${meal.creator_email}`}>{meal.creator}</a>
                    </p>
                    <p className={classes.summary}>{meal.summary}</p>
                </div>
            </header>
            <main>
                <p className={classes.instructions} dangerouslySetInnerHTML={{
                    __html: instructions,
                }}></p>
            </main>
        </>
    )
}