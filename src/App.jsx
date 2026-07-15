import { Builder, ReviewPanel } from './components'

export default function App() {
    return (
        <main className="container mx-auto px-4 py-10">
            <div className="flex flex-col gap-8 
                            md:flex-row md:items-start md:gap-8
                            lg:flex-col lg:gap-8">
                <div className="w-full md:w-[420px] lg:w-full">
                    <Builder />
                </div>
                <div className="w-full md:flex-1 lg:w-full">
                    <ReviewPanel />
                </div>
            </div>
        </main>
    )
}