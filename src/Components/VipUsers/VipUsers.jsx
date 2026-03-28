import React, { use } from 'react';
import VipUser from './VipUser';

const VipUsers = ({vipUsersPromise}) => {
    const vipUsers = use(vipUsersPromise)
    console.log(vipUsers)
    return (
        <div>
            <h2>Vip Users {vipUsers.length}</h2>
            <div className='user'>
                {vipUsers.map(user => <VipUser key={user.id} user={user}></VipUser>)}
            </div>
        </div>
    );
};

export default VipUsers;