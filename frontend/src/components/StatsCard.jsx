import React from 'react'

function StatsCard({ title, value, icon }){

    return(
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg">

            <div className="flex justify-between items-center">

                <div>
                    <p className="text-gray-500 text-sm">
                        {title}
                    </p>

                    <h2 className="text-3xl font-bold text-green-900 mt-3">
                        {value}
                    </h2>
                </div>

                <span className="text-4xl">
                    {icon}
                </span>

            </div>

        </div>
    )
}

export default StatsCard