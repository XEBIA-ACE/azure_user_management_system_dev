/** Error Screen - shown for unknown routes and for invalid environment configuration. */
export interface ErrorScreenProps {
  title?: string;
  message?: string;
}

export function ErrorScreen({
  title = 'Something went wrong',
  message = 'The page you requested could not be found.',
}: ErrorScreenProps) {
  return (
    <section aria-labelledby="error-title" role="alert">
      <h2 id="error-title" className="text-error">
        {title}
      </h2>
      <p>{message}</p>
    </section>
  );
}
