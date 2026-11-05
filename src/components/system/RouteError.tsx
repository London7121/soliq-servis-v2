import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { Button, Result } from 'antd';

/**
 * Sahifa ichida kutilmagan xato bo'lsa yoki yangi deploydan keyin eski chunk topilmasa.
 * Chunk xatosida sahifani bir marta avtomatik yangilaymiz.
 */
export function RouteError() {
  const error = useRouteError();

  const isChunkError =
    error instanceof Error && /dynamically imported module|Importing a module script failed/i.test(error.message);

  if (isChunkError && !sessionStorage.getItem('chunk_reload')) {
    sessionStorage.setItem('chunk_reload', '1');
    window.location.reload();
    return null;
  }
  sessionStorage.removeItem('chunk_reload');

  const status = isRouteErrorResponse(error) ? error.status : 500;

  return (
    <div className="grid min-h-screen place-items-center bg-page p-6">
      <Result
        status={status === 404 ? '404' : '500'}
        title={status === 404 ? 'Sahifa topilmadi' : 'Xatolik yuz berdi'}
        subTitle={status === 404 ? undefined : 'Sahifani yangilab ko‘ring yoki bosh sahifaga qayting.'}
        extra={
          <div className="flex justify-center gap-3">
            <Button onClick={() => window.location.reload()}>Yangilash</Button>
            <Link to="/">
              <Button type="primary">Bosh sahifa</Button>
            </Link>
          </div>
        }
      />
    </div>
  );
}
