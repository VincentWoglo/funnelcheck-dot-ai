import { Button } from '@headlessui/react'


function Header(){
    return (
        <section className="navigation-section bg-gray-100">
            <div className="container flex items-center justify-between m-auto max-w-7xl pt-4 pb-4">
                <div className="text-black">
                    <img src="https://www.gstatic.com/pagespeed/insights/ui/logo/favicon_48.png" width="24" height="24" alt="PageSpeed Insights logo" data-atf="true" data-iml="252.89999999850988"></img>
                    Logo here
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

export { Header }
