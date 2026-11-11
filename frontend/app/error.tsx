//we are creating this file to treat error because the backend may not respond, so we have to throw an error and the page cannot be displayed anymore
// if the projects can t be loaded, we will load the omponent and display something like the projects can t be loaded or something
'use client';


export default function Error({ reset }: { error: Error; reset: () => void }) {  //reset=nextjs send automatically 2 props, the encountered error and reset, a function that retries to show the page again. we are using only reset, because the error message contains technical information that is not useful for the user
    return (
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                <span>Couldn&apos;t load projects. Check that the backend is running.</span>
                <button type="button" onClick={reset} className="font-medium underline">
                    Retry
                </button>
            </div>
        </main>
    );
}
