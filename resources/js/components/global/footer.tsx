import { Button } from '@headlessui/react'


function Footer(){
    return (
        <section className="navigation-section bg-stone-50">
            <div className="container flex items-center justify-between m-auto max-w-7xl pt-4 pb-4">
                <div className="text-black">
                    Footer Logo here
                </div>
                <nav>
                    <Button className="rounded cursor-pointer bg-blue-700 px-4 py-2 text-1xl text-white data-hover:bg-blue-800">
                        Login
                    </Button>
                    <Button className="ml-8 cursor-pointer rounded bg-blue-700 px-4 py-2 text-1xl text-white data-hover:bg-blue-800">
                        Register
                    </Button>
                </nav>
            </div>
        </section>
    )
};

export { Footer }
