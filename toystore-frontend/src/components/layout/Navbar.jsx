import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Bell,
  Gift,
  Info,
  MessageSquare,
  LogOut,
  User,
  ShoppingCart
} from 'lucide-react';

import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import FilterBar from '../common/FilterBar';
const Navbar = ({
  category,
  setCategory,
  search,
  setSearch
}) => {

  const navigate = useNavigate();

  const { getUser, logout, isAuthenticated } = useAuth();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(null);

  const dropdownRef = useRef(null);
  const profileRef = useRef(null);


  useEffect(() => {
    const currentUser = getUser();
    setUser(currentUser);
  }, [getUser]);


  // LOAD NOTIFICATIONS
  const loadNotifications = () => {

    const savedNotifications = JSON.parse(
      localStorage.getItem('userNotifications') || '[]'
    );

    setNotifications(savedNotifications);
  };


  useEffect(() => {

    loadNotifications();

    window.addEventListener('storage', loadNotifications);

    return () => {
      window.removeEventListener('storage', loadNotifications);
    };

  }, []);


  // MARK AS READ
  const markAllAsRead = () => {

    const updated = notifications.map((item) => ({
      ...item,
      unread: false
    }));

    localStorage.setItem(
      'userNotifications',
      JSON.stringify(updated)
    );

    setNotifications(updated);
  };


  // CLEAR NOTIFICATIONS
  const clearAll = () => {

    localStorage.removeItem('userNotifications');
    setNotifications([]);
  };


  // LOGOUT
  const handleLogout = () => {

    logout();

    setShowProfile(false);

    navigate('/login');
  };


  // CLICK OUTSIDE
  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };

  }, []);


  // ICON NOTIFICATION
  const getIcon = (type) => {

    switch (type) {

      case 'order':
        return <ShoppingCart size={16} />;

      case 'message':
        return <MessageSquare size={16} />;

      default:
        return <Gift size={16} />;
    }
  };


  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;


  return (

    <nav
      className="
                bg-white
                border-b
                border-gray-200
                px-6
                md:px-12
                py-5
                flex
                items-center
                justify-between
                shadow-sm
                sticky
                top-0
                z-50
            "
    >

      {/* LOGO */}
      <div className="flex items-center">

        <Link to="/">

          <h1
            className="
                            text-3xl
                            font-bold
                            text-blue-600
                            tracking-tight
                        "
          >
            🧸 ToyStore
          </h1>

        </Link>
      </div>

      {/* CENTER FILTER */}
      <div className="w-[700px] mx-10 hidden md:flex">

        <FilterBar
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
        />

      </div>

      <div className="flex items-center gap-4">
        <button
          className="
                        p-2
                        rounded-full
                        border
                        border-gray-200
                        text-gray-500
                        hover:bg-gray-100
                        transition
                    "
        >
          <Heart size={20} />
        </button>

        <div
          className="relative"
          ref={dropdownRef}
        >

          <button
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
            className={`
                            p-2
                            rounded-full
                            border
                            border-gray-200
                            transition
                            relative
                            ${showNotifications
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-500 hover:bg-gray-100'
              }
                        `}
          >

            <Bell size={20} />

            {unreadCount > 0 && (
              <span
                className="
                                    absolute
                                    top-2
                                    right-2
                                    w-2.5
                                    h-2.5
                                    rounded-full
                                    bg-red-500
                                    border-2
                                    border-white
                                "
              />
            )}
          </button>



          {/* DROPDOWN */}
          {showNotifications && (

            <div
              className="
                                absolute
                                right-0
                                mt-3
                                w-80
                                bg-white
                                rounded-2xl
                                shadow-xl
                                border
                                border-gray-200
                                overflow-hidden
                            "
            >
              <div
                className="
                                    p-4
                                    border-b
                                    border-gray-100
                                    flex
                                    justify-between
                                    items-center
                                "
              >

                <h3 className="font-bold text-gray-800">
                  Thông báo
                </h3>

                <div className="flex gap-3">

                  {notifications.length > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="
                                                text-xs
                                                text-blue-600
                                                hover:underline
                                            "
                    >
                      Đọc hết
                    </button>
                  )}

                  <button
                    onClick={clearAll}
                    className="
                                            text-xs
                                            text-red-500
                                            hover:underline
                                        "
                  >
                    Xóa
                  </button>

                </div>
              </div>



              {/* CONTENT */}
              <div className="max-h-96 overflow-y-auto">

                {notifications.length > 0 ? (

                  notifications.map((noti) => (

                    <div
                      key={noti.id}
                      className={`
                                                p-4
                                                flex
                                                gap-3
                                                border-b
                                                border-gray-100
                                                hover:bg-gray-50
                                                transition
                                                ${noti.unread
                          ? 'bg-blue-50/40'
                          : ''
                        }
                                            `}
                    >

                      <div
                        className={`
                                                    w-9
                                                    h-9
                                                    rounded-full
                                                    flex
                                                    items-center
                                                    justify-center
                                                    shrink-0
                                                    ${noti.unread
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-400'
                          }
                                                `}
                      >
                        {getIcon(noti.type)}
                      </div>

                      <div className="flex flex-col gap-1">

                        <p
                          className={`
                                                        text-sm
                                                        ${noti.unread
                              ? 'font-semibold text-gray-800'
                              : 'text-gray-500'
                            }
                                                    `}
                        >
                          {noti.text}
                        </p>

                        <span className="text-[11px] text-gray-400">
                          {noti.time}
                        </span>
                      </div>
                    </div>
                  ))

                ) : (

                  <div
                    className="
                                            p-10
                                            flex
                                            flex-col
                                            items-center
                                            text-center
                                            gap-3
                                        "
                  >

                    <Bell
                      size={40}
                      className="text-gray-300"
                    />

                    <p className="text-sm text-gray-400">
                      Không có thông báo mới
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>



        {/* PROFILE */}
        <div
          className="relative"
          ref={profileRef}
        >

          {isAuthenticated() ? (

            <>
              <button
                onClick={() =>
                  setShowProfile(!showProfile)
                }
                className="
                                    w-11
                                    h-11
                                    rounded-full
                                    overflow-hidden
                                    border
                                    border-gray-200
                                    hover:ring-2
                                    hover:ring-blue-500
                                    transition
                                "
              >

                <img
                  src="https://i.pravatar.cc/150"
                  alt="user"
                  className="w-full h-full object-cover"
                />
              </button>



              {showProfile && (

                <div
                  className="
                                        absolute
                                        right-0
                                        mt-3
                                        w-52
                                        bg-white
                                        rounded-xl
                                        border
                                        border-gray-200
                                        shadow-lg
                                        overflow-hidden
                                    "
                >

                  <div
                    className="
                                            p-4
                                            border-b
                                            border-gray-100
                                        "
                  >

                    <p className="font-bold text-gray-800">
                      {user?.name || 'Người dùng'}
                    </p>

                    <p className="text-xs text-gray-400">
                      {user?.email}
                    </p>
                  </div>



                  <Link
                    to="/profile"
                    onClick={() =>
                      setShowProfile(false)
                    }
                    className="
                                            flex
                                            items-center
                                            gap-2
                                            px-4
                                            py-3
                                            hover:bg-gray-50
                                            transition
                                            text-gray-700
                                            border-b
                                            border-gray-100
                                        "
                  >

                    <User size={16} />

                    Hồ sơ
                  </Link>



                  <button
                    onClick={handleLogout}
                    className="
                                            w-full
                                            flex
                                            items-center
                                            gap-2
                                            px-4
                                            py-3
                                            text-red-500
                                            hover:bg-red-50
                                            transition
                                        "
                  >

                    <LogOut size={16} />

                    Đăng xuất
                  </button>
                </div>
              )}
            </>

          ) : (

            <Link
              to="/login"
              className="
                                px-5
                                py-2
                                rounded-lg
                                bg-blue-600
                                text-white
                                font-semibold
                                hover:bg-blue-700
                                transition
                            "
            >
              Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;