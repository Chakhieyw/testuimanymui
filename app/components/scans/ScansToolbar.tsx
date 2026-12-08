"use client";

/**
 * แถบเครื่องมือของหน้า /scans: ช่องค้นหา + chip กรองสถานะ
 * (controlled component — state อยู่ที่หน้า page)
 */
import Chip from "@mui/material/Chip";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { brand, slate } from "../../theme/tokens";
import { FILTERS, type StatusFilter } from "../../scans/_components/scanList";

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  filter: StatusFilter;
  onFilterChange: (value: StatusFilter) => void;
};

export default function ScansToolbar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
}: Props) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1.5}
      sx={{
        mb: 2.5,
        alignItems: { sm: "center" },
        justifyContent: "space-between",
      }}
    >
      <TextField
        size="small"
        placeholder="Search patient, ID, or region…"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        sx={{
          width: { xs: "100%", sm: 320 },
          "& .MuiOutlinedInput-root": {
            borderRadius: 999,
            backgroundColor: slate(0.04),
          },
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon
                  sx={{ fontSize: 18, color: "text.disabled" }}
                />
              </InputAdornment>
            ),
          },
        }}
      />

      {/* กลุ่ม chip กรอง — ตัวที่เลือกจะมีพื้น brand จาง ๆ */}
      <Stack
        direction="row"
        spacing={0.75}
        sx={{ flexWrap: "wrap", gap: 0.75 }}
      >
        {FILTERS.map((item) => {
          const active = filter === item;
          return (
            <Chip
              key={item}
              label={item}
              size="small"
              clickable
              onClick={() => onFilterChange(item)}
              sx={{
                fontWeight: active ? 600 : 500,
                color: active ? "primary.light" : "text.secondary",
                backgroundColor: active ? brand(0.14) : slate(0.06),
                border: "1px solid",
                borderColor: active ? brand(0.35) : slate(0.12),
                "&:hover": {
                  backgroundColor: active ? brand(0.2) : slate(0.12),
                },
              }}
            />
          );
        })}
      </Stack>
    </Stack>
  );
}
