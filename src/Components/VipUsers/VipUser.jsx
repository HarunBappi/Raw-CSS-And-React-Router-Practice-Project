import React from 'react';

const VipUser = ({user}) => {
     const {name, email, phone} = user;
    return (
        <div className='user-box'>
            <h2>{name}</h2>
            <h4>{email}</h4>
            <p>{phone}</p>
        </div>
    );
};

export default VipUser;