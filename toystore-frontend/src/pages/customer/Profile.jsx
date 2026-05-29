import { User, Mail, ShieldCheck, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem('user')
  );

  const handleLogout = () => {

    localStorage.removeItem('token');
    localStorage.removeItem('user');

    navigate('/login');
  };

  return (

    <div className="min-h-screen bg-gray-100 px-6 py-10">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-md overflow-hidden">

        {/* TOP */}
        <div className="bg-blue-600 h-40 relative">

          <div className="
            absolute
            left-1/2
            -bottom-16
            -translate-x-1/2
          ">

            <img
              src="https://i.pravatar.cc/200"
              alt="avatar"
              className="
                w-32
                h-32
                rounded-full
                border-4
                border-white
                object-cover
                shadow-lg
              "
            />

          </div>

        </div>

        {/* CONTENT */}
        <div className="pt-24 pb-10 px-8 text-center">

          <h1 className="text-4xl font-bold text-gray-800">
            {user?.name}
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back 👋
          </p>

          {/* ROLE */}
          <div className="
            inline-flex
            items-center
            gap-2
            bg-blue-100
            text-blue-600
            px-4
            py-2
            rounded-full
            mt-5
            font-medium
          ">

            <ShieldCheck size={18} />

            {user?.role || 'Customer'}

          </div>

          {/* INFO */}
          <div className="
            mt-10
            grid
            grid-cols-1
            md:grid-cols-2
            gap-6
          ">

            {/* NAME */}
            <div className="
              bg-gray-50
              rounded-2xl
              p-5
              text-left
            ">

              <div className="
                flex
                items-center
                gap-3
                mb-3
              ">

                <User className="text-blue-500" />

                <p className="text-gray-500">
                  Full Name
                </p>

              </div>

              <h2 className="text-2xl font-bold">
                {user?.name}
              </h2>

            </div>

            {/* EMAIL */}
            <div className="
              bg-gray-50
              rounded-2xl
              p-5
              text-left
            ">

              <div className="
                flex
                items-center
                gap-3
                mb-3
              ">

                <Mail className="text-blue-500" />

                <p className="text-gray-500">
                  Email Address
                </p>

              </div>

              <h2 className="text-xl font-bold break-all">
                {user?.email}
              </h2>

            </div>

          </div>

          {/* BUTTONS */}
          <div className="
            mt-10
            flex
            justify-center
            gap-4
          ">

            <button
              onClick={() => navigate('/home')}
              className="
                px-6
                py-3
                rounded-2xl
                bg-gray-200
                hover:bg-gray-300
                transition
                font-semibold
              "
            >
              Trang chủ
            </button>

            <button
              onClick={handleLogout}
              className="
                flex
                items-center
                gap-2
                px-6
                py-3
                rounded-2xl
                bg-red-500
                hover:bg-red-600
                text-white
                transition
                font-semibold
              "
            >

              <LogOut size={18} />

              Đăng xuất

            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;