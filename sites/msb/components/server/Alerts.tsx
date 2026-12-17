import { listAlerts, type Alert as CmsAlert } from '@msb/cms-sdk';
import { MarkdownRenderer } from './MarkdownRenderer/MarkdownRenderer';
import { Alert } from '@matsugov/ui/Alert';

/** The site's own alerts, plus the alerts for every site. */
export async function Alerts({ site }: { site: string }) {
  let alerts: CmsAlert[];
  try {
    alerts = await listAlerts({ site });
  } catch (error) {
    // Alerts are on every page, so a CMS outage shouldn't take pages down.
    console.error('Error fetching alerts:', error);
    return;
  }

  function getAlertType(urgency: number) {
    switch (urgency) {
      case 1:
        return 'success';
      case 2:
        return 'info';
      case 3:
        return 'warning';
      case 4:
        return 'error';
      case 5:
        return 'emergency';
    }
  }

  return (
    <>
      {!!alerts.length && (
        <ul>
          {alerts.map((alert) => (
            <li key={alert.id}>
              <Alert
                type={getAlertType(alert.urgency)}
                slim={!!alert.urgency && alert.urgency < 4}
                title={
                  !!alert.urgency && alert.urgency >= 4
                    ? alert.title
                      ? alert.title
                      : undefined
                    : undefined
                }
              >
                {alert.body && (
                  <MarkdownRenderer>{alert.body}</MarkdownRenderer>
                )}
              </Alert>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
