import React from 'react';
import Button from './Button';

const UserCard = ({ user }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-6 max-w-md md:max-w-2xl mx-auto border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="relative">
                <img
                    className="w-24 h-24 rounded-full object-cover shadow-sm ring-4 ring-white"
                    src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}
                    alt={user.name}
                />
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
            </div>
            <div className="flex-1 text-center md:text-left space-y-2">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                    <p className="text-sm text-gray-500 font-medium">{user.role || 'Usuario'}</p>
                </div>
                <p className="text-gray-600">{user.email}</p>
                <div className="flex justify-center md:justify-start gap-3 pt-2">
                    <Button variant="primary">Seguir</Button>
                    <Button variant="secondary">Mensaje</Button>
                </div>
            </div>
        </div>
    );
};

export default UserCard;
