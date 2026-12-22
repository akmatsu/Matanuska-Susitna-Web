import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@matsugov/ui/Card';
import { Text } from '@matsugov/ui/Text';
import { FC } from 'react';
import { Link } from '../Link';
import { PhoneLink } from '../PhoneLink';
import { gql } from '@msb/js-sdk/gql';
import { getClientHandler } from '@/utils/apollo/utils';
import { LinkButton } from '../LinkButton';
import {
  parseSpreadsheetDate,
  formatCalendarDate,
} from './boardDirectoryDates';

const query = gql(`
  query GetBoardApplication {
    boardPage {
      applicationForm { 
        title
        file {
          url
          filename
        }
      }
    }
  }
`);

interface DirectoryMember {
  BoardPosition: string;
  MemberTitle?: string;
  Fax?: string;
  FirstName?: string;
  LastName?: string;
  'E-mail'?: string;
  Cell?: string;
  CellPhone?: string;
  HomePhone?: string;
  WorkPhone?: string;
  Address?: string;
  City?: string;
  State?: string;
  Zip?: string;
  TermEnds?: number | string;
  TermBegins?: number | string;
  TypeOfTerm?: string;
  NumberOfTerms?: string;
  Company?: string;
  'Middle Initial'?: string;
}

interface BoardDirectoryDisplayProps {
  data: DirectoryMember[];
}

const BoardDirectoryDisplay: FC<BoardDirectoryDisplayProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="text-gray-500">No directory information available.</p>;
  }

  return (
    <ul className="space-y-4">
      {data.map((member, index) => (
        <DirectoryCard key={index} member={member} />
      ))}
    </ul>
  );
};

const DirectoryCard: FC<{ member: DirectoryMember }> = async ({ member }) => {
  const isVacancy = !member.FirstName && member.LastName === 'vacancy';
  // Some spreadsheet rows already have a period after the initial.
  const middleInitial = member['Middle Initial']?.trim().replace(/\.+$/, '');
  const fullName = [
    member.FirstName,
    middleInitial ? `${middleInitial}.` : undefined,
    member.LastName,
  ]
    .filter(Boolean)
    .join(' ');
  const address = [member.Address, member.City, member.State, member.Zip]
    .filter(Boolean)
    .join(', ')
    .replace(', ,', ',');

  const termBegins = formatCalendarDate(
    parseSpreadsheetDate(member.TermBegins),
  );
  const termEnds = formatCalendarDate(parseSpreadsheetDate(member.TermEnds));

  if (isVacancy) {
    const { data } = await getClientHandler({
      query,
    });

    const applicationForm = data?.boardPage?.applicationForm;
    const applicationUrl = applicationForm?.file?.url;

    return (
      <Card as="li" className="bg-yellow-5! border-warning! h-full">
        <CardHeader>
          <CardTitle as="h2">
            Vacant Position{' '}
            {member.MemberTitle ? `- ${member.MemberTitle}` : ''}
          </CardTitle>
          {member.BoardPosition && (
            <Text type="subtitle">{member.BoardPosition}</Text>
          )}
          {(member.TypeOfTerm ||
            member.NumberOfTerms ||
            termBegins ||
            termEnds) && (
            <div className="flex items-start gap-1">
              <span className="text-sm">
                {member.TypeOfTerm && `Type: ${member.TypeOfTerm}`}
                {member.TypeOfTerm && member.NumberOfTerms ? ' · ' : ''}
                {member.NumberOfTerms && `Terms: ${member.NumberOfTerms}`}
                {(member.TypeOfTerm || member.NumberOfTerms) &&
                (termBegins || termEnds)
                  ? ' · '
                  : ''}
                {termBegins && (
                  <>
                    Begins: <span className="font-semibold">{termBegins}</span>
                  </>
                )}
                {termBegins && termEnds ? ' · ' : ''}
                {termEnds && (
                  <>
                    Term Ends: <span className="font-semibold">{termEnds}</span>
                  </>
                )}
              </span>
            </div>
          )}
        </CardHeader>
        <CardBody>
          <p className="text-muted-foreground text-sm">
            This board seat is currently vacant.
          </p>
        </CardBody>
        {applicationForm && applicationUrl && (
          <CardFooter>
            <LinkButton href={applicationUrl} color="primary">
              Apply
            </LinkButton>
          </CardFooter>
        )}
      </Card>
    );
  }

  return (
    <Card as="li" className="h-full">
      <CardHeader>
        <div className="mb-2">
          <CardTitle as="h2">
            {fullName || 'Board Member'}{' '}
            {member.MemberTitle ? `- ${member.MemberTitle}` : ''}
          </CardTitle>
          {member.BoardPosition || member.Company ? (
            <Text type="subtitle">
              {member.BoardPosition}
              {member.BoardPosition && member.Company ? ' · ' : ''}
              {member.Company}
            </Text>
          ) : null}
        </div>
        {(member.TypeOfTerm ||
          member.NumberOfTerms ||
          termBegins ||
          termEnds) && (
          <div className="flex items-start gap-1">
            <span className="text-sm">
              {member.TypeOfTerm && `Type: ${member.TypeOfTerm}`}
              {member.TypeOfTerm && member.NumberOfTerms ? ' · ' : ''}
              {member.NumberOfTerms && `Terms: ${member.NumberOfTerms}`}
              {(member.TypeOfTerm || member.NumberOfTerms) &&
              (termBegins || termEnds)
                ? ' · '
                : ''}
              {termBegins && (
                <>
                  Started: <span className="font-semibold">{termBegins}</span>
                </>
              )}
              {termBegins && termEnds ? ' · ' : ''}
              {termEnds && (
                <>
                  Ends: <span className="font-semibold">{termEnds}</span>
                </>
              )}
            </span>
          </div>
        )}
      </CardHeader>
      <CardBody>
        <ul className="grid gap-2 sm:grid-cols-2">
          {member['E-mail'] && (
            <li className="flex items-center gap-1">
              <div
                className="bg-primary inline-flex items-center justify-center rounded-full p-1"
                aria-hidden
              >
                <span className="icon-[mdi--email] size-4 text-white" />
              </div>
              <span>
                <span className="sr-only">Email: </span>
                <Link href={`mailto:${member['E-mail']}`} className="truncate">
                  {member['E-mail']}
                </Link>
              </span>
            </li>
          )}
          {member.Cell ||
            (member.CellPhone && (
              <li className="flex items-center gap-1">
                <div
                  className="bg-primary inline-flex items-center justify-center rounded-full p-1"
                  aria-hidden
                >
                  <span className="icon-[mdi--cellphone] size-4 text-white" />
                </div>
                <span>
                  <span className="sr-only">Cell Phone: </span>
                  <PhoneLink
                    phoneNumber={member.Cell || member.CellPhone}
                    className="truncate"
                  />
                </span>
              </li>
            ))}
          {member.HomePhone && (
            <li className="flex items-center gap-1">
              <div
                className="bg-primary inline-flex items-center justify-center rounded-full p-1"
                aria-hidden
              >
                <span className="icon-[mdi--phone] size-4 text-white" />
              </div>
              <span>
                <span className="sr-only">Home Phone: </span>
                <PhoneLink
                  phoneNumber={member.HomePhone}
                  className="truncate"
                />
              </span>
            </li>
          )}
          {member.WorkPhone && (
            <li className="flex items-center gap-1">
              <div
                className="bg-primary inline-flex items-center justify-center rounded-full p-1"
                aria-hidden
              >
                <span className="icon-[mdi--briefcase] size-4 text-white" />
              </div>
              <span>
                <span className="sr-only">Work Phone: </span>
                <PhoneLink
                  phoneNumber={member.WorkPhone}
                  className="truncate"
                />
              </span>
            </li>
          )}

          {/* The underlying system erroneously labels cell number as fax, so we just treat them as Cell phone numbers */}
          {member.Fax && (
            <li className="flex items-center gap-1">
              <div
                className="bg-primary inline-flex items-center justify-center rounded-full p-1"
                aria-hidden
              >
                <span className="icon-[mdi--cellphone] size-4 text-white" />
              </div>
              <span>
                <span className="sr-only">Cell: </span>
                <PhoneLink phoneNumber={member.Fax} className="truncate" />
              </span>
            </li>
          )}
          {address && (
            <li className="flex items-start gap-1">
              <div
                className="bg-primary mt-0.5 inline-flex items-center justify-center rounded-full p-1"
                aria-hidden
              >
                <span className="icon-[mdi--map-marker] size-4 text-white" />
              </div>
              <span>
                <span className="sr-only">Address: </span>
                <span className="text-sm">{address}</span>
              </span>
            </li>
          )}
        </ul>
      </CardBody>
    </Card>
  );
};

export { BoardDirectoryDisplay };
