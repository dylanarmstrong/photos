import type { Album } from '../../album.js';
import { Layout } from '../../components/layout.js';
import { Th } from '../../components/th.js';
import { Row } from './row.js';

type Properties = {
  readonly albums: Album[] | undefined;
};

const HomePage = ({ albums }: Properties) => {
  const albumRows = albums?.map((album) => (
    <Row album={album} key={album.name} />
  ));

  return (
    <Layout header="Photo Albums">
      <table className="border-collapse text-base">
        <thead>
          <tr>
            <Th border mobile sticky>
              photos
            </Th>
            <Th border mobile sticky>
              country
            </Th>
            <Th border sticky>
              month
            </Th>
            <Th border mobile sticky>
              year
            </Th>
            <Th border sticky>
              count
            </Th>
          </tr>
        </thead>
        <tbody className="[&>tr]:first:[&_td]:border-t-0">{albumRows}</tbody>
      </table>
    </Layout>
  );
};

export { HomePage };
