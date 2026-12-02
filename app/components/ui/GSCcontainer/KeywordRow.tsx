/**
 * Table row for the GSC keyword table: renders the visible cells and no actions column.
 * Uses row and index; removeKeyword and keywordIds are unused because the menu cell is commented out.
 */

import React from "react";
import { Row } from "@tanstack/react-table";
import { flexRender } from "@tanstack/react-table";
// import KeywordRowMenu from "./KeywordRowMenu";

interface KeywordRowProps {
  row: Row<any>;
  index: number;
  removeKeyword: (id: string) => void;
  keywordIds: string[];
}

export default function KeywordRow({
  row,
  index,
  removeKeyword,
  keywordIds,
}: KeywordRowProps) {
  return (
    <tr className="overflow-hidden">
      {row.getVisibleCells().map((cell) => (
        <td
          key={cell.id}
          className="px-6 py-1 whitespace-nowrap dark:border dark:border-b-red-500"
        >
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </td>
      ))}
      {/* <td className="px-2 py-1 whitespace-nowrap">
        <KeywordRowMenu
          keywordId={row.original.id}
          removeKeyword={removeKeyword}
          keywordIds={keywordIds}
        />
      </td> */}
    </tr>
  );
}
