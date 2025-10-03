import Link from 'next/link'
import classes from './page.module.css'
import MealsGrid from '../component/meals/meals-grid'
import { getMeals } from '../lib/meals';
import { Suspense } from 'react';


export const metadata = {
    title: "All Meals",
    description: 'Browse the delicious meals shared by our community'
}


async function Meals() {
    const meals = await getMeals();
    return <MealsGrid meals={meals} />
}

// In Next js we can use Async to component page 
// Also Next js has aggressive caching in built
export default function MealsPage() {

    // Since this runs in serverside , we can directly reach to the database directly
    // Just to show we can use asyn we have added it 



    return <>
        <header className={classes.header}>
            <h1>
                Delicious Meals, created <span className={classes.highlight}>by you</span>
            </h1>
            <p>Choose your favourite recipe and cook it yourself. It is easy and fun</p>
            <p className={classes.cta}>
                <Link href={"/meals/share"}>
                    Share Your Favourite Recipe
                </Link>
            </p>
        </header>
        <main className={classes.main}>
            <Suspense fallback={<p className={classes.loading}>Fetching meals...</p>}>
                <Meals />
            </Suspense>
        </main>
    </>
}