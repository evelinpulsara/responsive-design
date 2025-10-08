'use client';

import React, { useState } from 'react';
import { Search, Settings, LogOut, Bell, MessageSquare, Plus, Play, ChevronLeft, ChevronRight, Users, Heart, Calendar } from 'lucide-react';

export default function NetflixInterface() {
  const [activeMenu, setActiveMenu] = useState('browse');

  const parties = [
    { 
      title: 'Cadaver', 
      subtitle: 'Horror marathon!',
      img: 'https://es.web.img3.acsta.net/pictures/18/10/25/11/04/2880612.jpg',
      members: 3
    },
    { 
      title: 'Bladerunner 2049', 
      subtitle: 'Sci fi binge',
      img: 'https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_.jpg',
      members: 3
    },
    { 
      title: 'Monsters Inc.', 
      subtitle: "Don't make me grew up",
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStq4aGfuVD-aS7cUbfFZFWSOaqh3wbLOYjSA&s',
      members: 3
    },
    { 
      title: 'Friends', 
      subtitle: 'We were on a break!',
      img: 'https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_.jpg',
      members: 4
    }
  ];

  const continueWatching = [
    { title: 'Haunting of Hill House', episode: '10xP', img: 'https://m.media-amazon.com/images/M/MV5BMTU4NzA4MDEwNF5BMl5BanBnXkFtZTgwMTQxODYzNjM@._V1_.jpg' },
    { title: 'Ratched', episode: '10xP', img: 'https://images.squarespace-cdn.com/content/v1/4ff36523e4b0d277e953d00a/1603347069100-1O01INGHINQZTGF3JC9M/ratched+portada.jpg?format=1000w' },
    { title: 'Bambie', episode: '1xP', img: 'https://images.cdn3.buscalibre.com/fit-in/360x360/ab/7c/ab7c4656fda02a9cf09c3ce76fadb396.jpg' },
    { title: 'Stranger Things', episode: '10xP', img: 'https://www.hola.com/horizon/landscape/736060101e49-strangerthings-s3-t.jpg' }
  ];

  const friends = [
    'https://i.pravatar.cc/150?img=1',
    'https://i.pravatar.cc/150?img=2',
    'https://i.pravatar.cc/150?img=3',
    'https://i.pravatar.cc/150?img=4',
    'https://i.pravatar.cc/150?img=5',
    'https://i.pravatar.cc/150?img=6',
    'https://i.pravatar.cc/150?img=7',
    'https://i.pravatar.cc/150?img=8'
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-white p-6 flex flex-col">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-black">
            Netflix<span className="text-red-600">.</span>
          </h1>
        </div>

        <div className="mb-8">
          <p className="text-xs text-gray-400 mb-3 uppercase tracking-wide">Menu</p>
          <div className="space-y-1">
            <button 
              onClick={() => setActiveMenu('browse')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                activeMenu === 'browse' 
                  ? 'text-red-600 bg-red-50 border-l-4 border-red-600' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Play className="w-5 h-5 fill-current" />
              <span className="font-medium">Browse</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-50 transition-all">
              <Heart className="w-5 h-5" />
              <span>Watchlist</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-50 transition-all">
              <Calendar className="w-5 h-5" />
              <span>Coming soon</span>
            </button>
          </div>
        </div>

        <div className="mb-8">
          <p className="text-xs text-gray-400 mb-3 uppercase tracking-wide">Social</p>
          <div className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Friends</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-all">
              <Users className="w-5 h-5" />
              <span>Parties</span>
            </button>
          </div>
        </div>

        <div className="mt-auto space-y-1">
          <p className="text-xs text-gray-400 mb-3 uppercase tracking-wide">General</p>
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-all">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-all">
            <LogOut className="w-5 h-5" />
            <span>Log out</span>
          </button>
        </div>

        <div className="mt-8 bg-gray-100 rounded-xl p-4 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-800 mb-1">Popcorn Addict</h3>
          <p className="text-xs text-gray-500 mb-3">4:06 viewing time</p>
          <button className="w-full bg-blue-200 text-blue-700 py-2 rounded-lg font-medium text-sm hover:bg-blue-300 transition-all">
            View challenges
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-gray-50">

        <div className="bg-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-all">
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-all">
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-300 transition-all"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-all">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-all">
              <MessageSquare className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3">
              <img 
                src="https://i.pravatar.cc/150?img=10" 
                alt="User" 
                className="w-10 h-10 rounded-full ring-2 ring-orange-400"
              />
              <div>
                <p className="font-semibold text-sm text-gray-800">Ramona F.</p>
                <p className="text-xs text-gray-400">Level 12</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="relative rounded-3xl overflow-hidden shadow-xl mb-8">
            <img 
              src="https://cinepremiere.com.mx/wp-content/uploads/2019/08/bts-pelicula.jpg" 
              alt="BTS" 
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-lg">
              <span className="text-white text-sm font-medium">10xP / episode</span>
              <div className="flex -space-x-2">
                <img src={friends[0]} alt="" className="w-6 h-6 rounded-full border-2 border-white" />
                <img src={friends[1]} alt="" className="w-6 h-6 rounded-full border-2 border-white" />
              </div>
              <span className="text-white text-xs">+3 friends are watching</span>
            </div>
            <div className="absolute bottom-8 left-8">
              <h2 className="text-5xl font-bold text-white mb-3">BTS: Bring The Soul</h2>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-green-400 font-semibold">88% Match</span>
                <span className="text-white/80">2 seasons</span>
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg">
                  <Play className="w-5 h-5 fill-current" />
                  Watch
                </button>
                <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-lg transition-all">
                  <Plus className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="absolute bottom-8 right-8 flex items-center gap-3">
              <button className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden hover:bg-white transition-all shadow-lg hover:scale-105 transform">
                <img 
                  src="https://cinepremiere.com.mx/wp-content/uploads/2019/08/bts-pelicula.jpg" 
                  alt="BTS"
                  className="w-20 h-20 object-cover"
                />
              </button>
              <button className="bg-orange-500 hover:bg-orange-600 rounded-2xl overflow-hidden transition-all shadow-lg hover:scale-105 transform">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmPlojf9UcsX59kxs5IbVhDZid7WivrCxYSQ&s" 
                  alt="Movie"
                  className="w-20 h-20 object-cover"
                />
              </button>
              <button className="bg-green-500 hover:bg-green-600 rounded-2xl overflow-hidden transition-all shadow-lg hover:scale-105 transform">
                <img 
                  src="https://img2.rtve.es/n/2088886" 
                  alt="Series"
                  className="w-20 h-20 object-cover"
                />
              </button>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Parties</h3>
              <div className="relative flex items-center w-40 h-2">
                <div className="w-full h-1 bg-gray-200 rounded-full" />
                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-4 bg-gray-400 rounded-full border-2 border-gray-300" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {parties.map((party, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all flex flex-col items-start h-40 justify-between">
                  <div className="flex w-full items-center">
                    <img 
                      src={party.img} 
                      alt={party.title} 
                      className="w-14 h-14 object-cover rounded-full shadow mr-4" 
                    />
                    <div className="flex-1"></div>
                    <div className="flex justify-end items-center ml-4">
                      {[...Array(Math.min(party.members, 3))].map((_, j) => (
                        <img key={j} src={friends[j]} alt="" className="w-6 h-6 rounded-full border-2 border-white -ml-2" />
                      ))}
                    </div>
                  </div>
                  <div className="w-full mt-4">
                    <h4 className="font-semibold text-gray-800 text-base mb-1">{party.title}</h4>
                    <p className="text-xs text-gray-400">{party.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Continue watching</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {continueWatching.map((item, i) => (
                <div key={i} className="relative rounded-2xl overflow-hidden transition-all cursor-pointer">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-white text-xs font-medium">
                    {item.episode}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h4 className="text-white font-semibold">{item.title}</h4>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-20 bg-white p-4 flex flex-col items-center gap-4 justify-center h-screen">
        <div className="flex flex-col items-center justify-center w-full">
          <button className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-red-700 transition-all mb-4">
            <Plus className="w-6 h-6" />
          </button>
          <div className="space-y-3 flex flex-col items-center justify-center w-full">
            {friends.map((friend, i) => (
              <img 
                key={i}
                src={friend} 
                alt="" 
                className="w-12 h-12 rounded-full ring-2 ring-gray-200 hover:ring-blue-400 transition-all cursor-pointer"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}