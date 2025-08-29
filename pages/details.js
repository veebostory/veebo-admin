import React from 'react'

function Details() {
    return (
        <div className="bg-white min-h-full py-10 px-5">
            <div className='border-2 rounded-[15px] border-dark-blue p-5'>
                <p className='text-2xl font-boldtext-black'>05-sep-2023 , Tuesday</p>
                {/* {moment(new Date()).format("DD-MMM-YYYY , dddd")} */}
                <p className='text-4xl font-bold text-black'>Hello <span className='text-custom-orange'>Demomail.</span> </p>
            </div>

            <div className='border-2 border-custom-orange rounded-[15px] w-full mt-5 p-5 bg-custom-lightBlue'>
                <p className='text-custom-orange font-medium text-2xl'>Details</p>
                <div>
                    <p className='text-custom-blue   text-xl'>Exam Type</p>
                </div>
            </div>
        </div>
    )
}

export default Details