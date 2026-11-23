import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { Button, Result } from 'antd';
import { useTranslation } from 'react-i18next';

/**
 * Sahifa ichida kutilmagan xato bo'lsa yoki yangi deploydan keyin eski chunk topilmasa.
 * Chunk xatosida sahifani bir marta avtomatik yangilaymiz.
 */
export function RouteError() {
  const error = useRouteError();
  const { t } = useTranslation();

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
        title={status === 404 ? t('UI.NOT_FOUND') : t('UI.ERROR')}
        subTitle={status === 404 ? undefined : t('UI.ERROR_HINT')}
        extra={
          <div className="flex justify-center gap-3">
            <Button onClick={() => window.location.reload()}>{t('UI.RELOAD')}</Button>
            <Link to="/">
              <Button type="primary">{t('UI.HOME')}</Button>
            </Link>
          </div>
        }
      />
    </div>
  );
}
