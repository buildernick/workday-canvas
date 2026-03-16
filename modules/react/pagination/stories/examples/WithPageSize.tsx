import * as React from 'react';
import {
  Pagination,
  getLastPage,
  getVisibleResultsMax,
  getVisibleResultsMin,
} from '@workday/canvas-kit-react/pagination';

export const WithPageSize = () => {
  const [pageSize, setPageSize] = React.useState(25);
  const totalCount = 250;
  const lastPage = getLastPage(pageSize, totalCount);

  return (
    <Pagination
      onPageChange={pageNumber => console.log('Page changed to:', pageNumber)}
      aria-label="Pagination"
      lastPage={lastPage}
    >
      <Pagination.Controls>
        <Pagination.StepToPreviousButton aria-label="Previous" />
        <Pagination.PageList>
          {({state}) =>
            state.range.map(pageNumber => (
              <Pagination.PageListItem key={pageNumber}>
                <Pagination.PageButton aria-label={`Page ${pageNumber}`} pageNumber={pageNumber} />
              </Pagination.PageListItem>
            ))
          }
        </Pagination.PageList>
        <Pagination.StepToNextButton aria-label="Next" />
        <Pagination.PageSizeSelect
          value={pageSize}
          onChange={newSize => {
            console.log('Page size changed to:', newSize);
            setPageSize(newSize);
          }}
          options={[25, 50, 100]}
        />
      </Pagination.Controls>
      <Pagination.AdditionalDetails>
        {({state}) =>
          `${getVisibleResultsMin(state.currentPage, pageSize)}-${getVisibleResultsMax(
            state.currentPage,
            pageSize,
            totalCount
          )} of ${totalCount} results`
        }
      </Pagination.AdditionalDetails>
    </Pagination>
  );
};
