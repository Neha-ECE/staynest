
import { Link, useLocation } from 'react-router-dom';

const AccountNav = () => {
    const { pathname } = useLocation();

    let subpage = pathname.split('/')?.[2];

    if (subpage === undefined) {
        subpage = 'profile';
    }

    const linkClasses = (type = null) => {
        let classes = 'flex justify-center mx-10 md:mx-0 gap-1 py-2 px-6 rounded-full';

        if (type === subpage) {
            classes += ' bg-primary text-white';
        } else {
            classes += ' bg-gray-200';
        }

        return classes;
    };

    return (
        <nav className="mt-24 mb-8 flex w-full flex-col justify-center gap-2 p-8 md:flex-row">
            <Link className={linkClasses('profile')} to={'/account'}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-6 w-6"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6.3a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.1a7.5 7.5 0 0 1 15 0"
                    />
                </svg>
                My Profile
            </Link>

            <Link className={linkClasses('bookings')} to={'/account/bookings'}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-6 w-6"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.75 3v2.25m10.5-2.25V5.25M3.75 9h16.5M4.5 5.25h15a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75V6a.75.75 0 0 1 .75-.75Z"
                    />
                </svg>
                My Bookings
            </Link>

            <Link className={linkClasses('places')} to={'/account/places'}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-6 w-6"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 12 12 3.75 21.75 12M4.5 10.5v9h15v-9M9 19.5v-6h6v6"
                    />
                </svg>
                My accomodations
            </Link>
        </nav>
    );
};

export default AccountNav;
