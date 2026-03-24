import { useMemo } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import emptyCartImage from "../assets/util/emptycart.png";
import { getAuthenticatedUser } from "../store/authSlice";
import { getTotalProductsQuantity } from "../store/cartSlice";
import CartTable from "./CartTable";
import PageTitle from "./PageTitle";

export default function Cart() {
  const totalProducts = useSelector(getTotalProductsQuantity);
  const user = useSelector(getAuthenticatedUser);

  const isAddressIncomplete = useMemo(() => {
    const { address } = user || {};
    const { street, city, state, postalCode, country } = address || {};
    return [street, city, state, postalCode, country].some(
      (field) => !field?.trim(),
    );
  }, [user]);
  const isCartEmpty = totalProducts === 0;

  return (
    <div className="min-h-213 py-12 bg-normalbg dark:bg-darkbg font-primary">
      <div className="max-w-4xl mx-auto px-4">
        <PageTitle title="Your Cart" />
        {!isCartEmpty ? (
          <>
            {isAddressIncomplete && (
              <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-4">
                <p className="text-yellow-700">
                  Please update your address details in your profile before
                  proceeding to checkout.
                </p>
              </div>
            )}
            <CartTable />
            <div className="flex justify-between mt-8 space-x-4">
              {/* Back to Products Button */}
              <Link
                to="/"
                className="py-2 px-4 bg-primary dark:bg-light text-white dark:text-black text-xl font-semibold rounded-sm flex justify-center items-center hover:bg-dark dark:hover:bg-lighter transition"
              >
                Back to Products
              </Link>
              {/* Proceed to Checkout Button */}
              <Link
                to={isAddressIncomplete ? "#" : "/checkout"}
                className={`py-2 px-4 text-white dark:text-black text-xl font-semibold rounded-sm flex justify-center items-center transition
                  ${
                    isAddressIncomplete
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-primary dark:bg-light hover:bg-dark dark:hover:bg-lighter"
                  }`}
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center text-gray-600 dark:text-lighter flex flex-col items-center">
            <p className="max-w-xl px-2 mx-auto text-base mb-4">
              Oops... Your cart is empty. Continue shopping
            </p>
            <img
              src={emptyCartImage}
              alt="Empty Cart"
              className="max-w-75 mx-auto mb-6 dark:bg-light dark:rounded-md"
            />
            <Link
              to="/"
              className="py-2 px-4 bg-primary dark:bg-light text-white dark:text-black text-xl font-semibold rounded-sm flex justify-center items-center hover:bg-dark dark:hover:bg-lighter transition"
            >
              Back to Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
