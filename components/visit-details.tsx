import { formatAddress, formatLocality, taverna } from '../content/taverna';
import { mapDirectionsUrl, mapSearchUrl } from '../lib/maps';
import { formatHours } from '../lib/opening-hours';
import { GoogleMap } from './google-map';
import { ArrowIcon } from './icons';
import { TimeZoneNote } from './time-zone-note';

export function VisitDetails() {
  const { address, directions, hours, notice } = taverna;
  const hasHours = hours.length > 0;
  if (!address && !hasHours) return null;

  const mapAddress = formatAddress();
  const HoursHeading = address ? 'h3' : 'h2';
  return (
    <section id="find-us" aria-labelledby="find-us-title" className="wrap section-y">
      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
        {address && (
          <div className={hasHours ? 'lg:col-span-5' : 'lg:col-span-7'}>
            <h2 id="find-us-title" className="section-title">Find us</h2>
            <p className="mt-4 font-display text-[1.3rem] leading-snug font-semibold wrap-anywhere">{address.street}</p>
            <p className="text-[1.1rem] wrap-anywhere">{formatLocality(address)}</p>
            {address.note && <p className="mt-3 max-w-[30rem] border-l-[3px] border-olive pl-3 text-[.95rem] text-muted">{address.note}</p>}
            <p className="mt-6 flex flex-wrap gap-3">
              <a className="button" href={mapDirectionsUrl(mapAddress)} rel="noopener">Get directions <ArrowIcon /></a>
              <a className="button button-ghost" href={mapSearchUrl(mapAddress)} rel="noopener">Open in Google Maps</a>
            </p>
            {directions.length > 0 && (
              <>
                <h3 className="mt-8 text-[1.3rem]">Getting here</h3>
                <ul className="mt-3 grid gap-2.5">
                  {directions.map(line => (
                    <li key={line} className="border-t border-rule pt-2.5 text-muted">{line}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
        {hasHours && (
          <div id="hours" className={address ? 'lg:col-span-3' : 'lg:col-span-5'}>
            <HoursHeading id={address ? undefined : 'find-us-title'} className={address ? 'text-[1.3rem]' : 'section-title'}>
              Opening hours
            </HoursHeading>
            <table className="mt-3 w-full text-[.98rem]">
              <tbody>
                {hours.map(entry => (
                  <tr key={entry.day} className="border-b border-rule">
                    <th scope="row" className="py-2 pr-3 text-left font-medium">{entry.day}</th>
                    <td className="py-2 text-right figures text-muted">{formatHours(entry)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <TimeZoneNote />
            {notice && <p className="mt-3 border-l-[3px] border-accent pl-3 text-[.95rem]">{notice}</p>}
            <p className="mt-3 text-[.85rem] text-muted">These are the taverna’s hours. They don’t promise a table, the terrace or a last kitchen order.</p>
          </div>
        )}
        {address && (
          <div className={hasHours ? 'lg:col-span-4' : 'lg:col-span-5'}>
            <GoogleMap address={mapAddress} className="h-full min-h-[22rem] print:hidden" />
          </div>
        )}
      </div>
    </section>
  );
}
