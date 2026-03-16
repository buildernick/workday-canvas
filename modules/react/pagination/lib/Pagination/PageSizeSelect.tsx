import * as React from 'react';
import {createComponent, ExtractProps} from '@workday/canvas-kit-react/common';
import {createStencil, px2rem} from '@workday/canvas-kit-styling';
import {mergeStyles} from '@workday/canvas-kit-react/layout';
import {system} from '@workday/canvas-tokens-web';
import {PaginationContext} from './usePaginationModel';

export interface PageSizeSelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  /**
   * The current page size value
   */
  value: number;
  /**
   * Callback fired when the page size changes
   */
  onChange: (pageSize: number) => void;
  /**
   * Array of page size options to display
   * @default [25, 50, 100]
   */
  options?: number[];
  /**
   * Whether to reset to page 1 when page size changes
   * @default true
   */
  resetPageOnChange?: boolean;
}

const pageSizeSelectStencil = createStencil({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: system.space.x2,
    fontSize: system.fontSize.subtext.medium,
    color: system.color.text.default,
  },
});

const selectInputStencil = createStencil({
  base: {
    padding: `${system.space.x1} ${system.space.x2}`,
    fontSize: system.fontSize.subtext.medium,
    color: system.color.text.default,
    backgroundColor: system.color.bg.default,
    border: `${px2rem(1)} solid ${system.color.border.input.default}`,
    borderRadius: system.shape.round,
    cursor: 'pointer',
    outline: 'none',
    '&:hover': {
      borderColor: system.color.border.input.strong,
    },
    '&:focus': {
      borderColor: system.color.border.primary.default,
      boxShadow: `0 0 0 ${px2rem(2)} ${system.color.bg.primary.soft}`,
    },
  },
});

/**
 * `Pagination.PageSizeSelect` is a dropdown that allows users to change the number of items
 * displayed per page. It automatically resets to page 1 when the page size changes (configurable).
 *
 * ```tsx
 * const [pageSize, setPageSize] = React.useState(25);
 * const totalCount = 250;
 * const lastPage = getLastPage(pageSize, totalCount);
 *
 * <Pagination aria-label="Pagination" lastPage={lastPage}>
 *   <Pagination.Controls>
 *     <Pagination.StepToPreviousButton aria-label="Previous" />
 *     <Pagination.PageList>
 *       {({state}) => state.range.map(page => (
 *         <Pagination.PageListItem key={page}>
 *           <Pagination.PageButton pageNumber={page} />
 *         </Pagination.PageListItem>
 *       ))}
 *     </Pagination.PageList>
 *     <Pagination.StepToNextButton aria-label="Next" />
 *     <Pagination.PageSizeSelect value={pageSize} onChange={setPageSize} />
 *   </Pagination.Controls>
 * </Pagination>
 * ```
 */
export const PageSizeSelect = createComponent('div')({
  displayName: 'Pagination.PageSizeSelect',
  Component(
    {
      value,
      onChange,
      options = [25, 50, 100],
      resetPageOnChange = true,
      ...elemProps
    }: PageSizeSelectProps,
    ref,
    Element
  ) {
    const model = React.useContext(PaginationContext);

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newPageSize = parseInt(e.target.value, 10);
      onChange?.(newPageSize);

      // Reset to page 1 when page size changes
      if (resetPageOnChange && model) {
        model.events.setCurrentPage(model.state.firstPage);
      }
    };

    return (
      <Element ref={ref} {...mergeStyles(elemProps, pageSizeSelectStencil())}>
        <label htmlFor="page-size-select">Show</label>
        <select
          id="page-size-select"
          value={value}
          onChange={handleChange}
          aria-label="Items per page"
          css={selectInputStencil()}
        >
          {options.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span>per page</span>
      </Element>
    );
  },
});
