export default function ProductLoading() {

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

            <div className="animate-pulse">

                <div className="mb-6 h-8 w-64 rounded bg-slate-800" />

                {[1, 2, 3, 4, 5].map((row) => (

                    <div
                        key={row}
                        className="mb-4 h-14 rounded bg-slate-800"
                    />

                ))}

            </div>

        </div>

    );

}