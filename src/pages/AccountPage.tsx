import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Package, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatINR } from '../utils/format';

export function AccountPage() {
  const { user, authMode, logout } = useAuth();
  const { orders } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const userOrders = orders.filter(
    (order) => !user || order.userId === user.uid || order.userId === 'guest'
  );

  const handleLogout = async () => {
    await logout();
    showToast('You have signed out.', 'info');
    navigate('/');
  };

  return (
    <div className="bg-[#FAF8F5] min-h-[75vh]">
      <section className="border-b border-[#E5DFD3] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
              Client Profile ·{' '}
              {authMode === 'firebase' ? 'Firebase Auth' : 'Demo Account'}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#141413]">
              Welcome, {user?.name}
            </h1>
            <p className="mt-1 text-sm text-[#5C574F]">{user?.email}</p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#FAF8F5] transition-colors self-start sm:self-auto cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 bg-white border border-[#E5DFD3] p-6 space-y-4 h-fit">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#F2EDE4] border border-[#E5DFD3] flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-[#937542]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#141413]">
                {user?.name}
              </p>
              <p className="text-xs text-[#5C574F]">{user?.email}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5DFD3] text-xs text-[#5C574F] space-y-2">
            <p>
              Authentication Mode:{' '}
              <strong className="text-[#141413]">
                {authMode === 'firebase'
                  ? 'Firebase Authentication'
                  : 'Demo Authentication'}
              </strong>
            </p>
            <p>
              Total Orders Recorded:{' '}
              <strong className="text-[#141413] tabular-nums">
                {userOrders.length}
              </strong>
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#141413]">
            Order History
          </h2>

          {userOrders.length === 0 ? (
            <div className="bg-white border border-[#E5DFD3] p-10 text-center">
              <Package className="w-7 h-7 text-[#937542] mx-auto mb-3" />
              <p className="font-display text-2xl font-medium text-[#141413]">
                No orders yet
              </p>
              <p className="mt-2 text-sm text-[#5C574F]">
                Completed demonstration orders will appear here.
              </p>
              <Link
                to="/explore"
                className="mt-5 inline-block px-6 py-2.5 text-sm font-medium bg-[#141413] text-[#FAF8F5]"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {userOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white border border-[#E5DFD3] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C574F]">
                      <span className="font-semibold text-[#141413] tabular-nums">
                        {order.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          dateStyle: 'medium',
                        })}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#937542] font-medium">
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#141413]">
                      {order.items
                        .map((i) => `${i.product.name} (×${i.quantity})`)
                        .join(', ')}
                    </p>
                    <p className="mt-1 text-xs text-[#5C574F]">
                      {order.paymentSummary}
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                    <span className="text-base font-semibold text-[#141413] tabular-nums">
                      {formatINR(order.total)}
                    </span>
                    <Link
                      to={`/order-success/${order.id}`}
                      className="text-xs font-medium text-[#141413] underline underline-offset-4 hover:text-[#937542]"
                    >
                      View Receipt
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
