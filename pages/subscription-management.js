import React, { useContext } from 'react'
import isAuth from '@/components/isAuth';
import moment from 'moment';
import { userContext } from './_app';
import Subscription from '@/components/Subscription';

function SubscriptionManagement(props) {
    const [user, setUser] = useContext(userContext);

    return (
        <div className="bg-white min-h-full py-10 px-5">
            <div className='border-2 rounded-[15px] border-dark-blue p-5'>
                <p className='text-2xl font-bold text-black MerriweatherSans'>{`${moment(new Date()).format('DD-MMM-YYYY')} , ${moment(new Date()).format('dddd')}`}</p>
                <p className='md:text-4xl text-3xl font-bold text-black MerriweatherSans pt-2'>Hello <span className='text-custom-orange'>{user?.fullName}</span></p>
            </div>

            <Subscription props={props} />
        </div>
    )
}

export default isAuth(SubscriptionManagement)