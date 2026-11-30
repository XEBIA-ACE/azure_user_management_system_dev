/**
 * Dashboard Screen — landing page after a successful login.
 *
 * GAP: No user/profile data is shown. The user-details contract isn't in the
 * approved spec yet.
 */
export function DashboardScreen() {
  return (
    <section className="screen" aria-labelledby="dashboard-title">
      <h1 id="dashboard-title">Dashboard</h1>
      <p>You are signed in.</p>
    </section>
  );
}
