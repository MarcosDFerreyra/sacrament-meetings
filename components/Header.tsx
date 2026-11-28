import NavLinks from './NavLinks';
import { connection } from 'next/server';
import { Show, SignInButton, SignOutButton } from '@clerk/nextjs';

// Same style as the links in NavLinks, so they look the same
const buttonClasses = 'rounded-md px-3 py-2 text-sm font-medium transition-colors text-blue-100 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

export default async function Header() {
    await connection();
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        timeZone: 'America/Argentina/Buenos_Aires'
    });
    
    return (
        <header className="bg-brand text-white shadow-md print:hidden" >
            <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                <div>
                    <p className="text-2xl font-bold">Florencio Varela Ward</p>
                    <p className="text-sm text-blue-100">{today}</p>
                </div>

                <div className="flex items-center gap-2">
                    <NavLinks />

                    <Show when="signed-in">
                        <SignOutButton>
                            <button type="button" className={buttonClasses}>Sign Out</button>
                        </SignOutButton>
                    </Show>

                    <Show when="signed-out">
                        <SignInButton>
                            <button type="button" className={buttonClasses}>Sign In</button>
                        </SignInButton>
                    </Show>
                </div>
            </div>
        </header>
    );
}