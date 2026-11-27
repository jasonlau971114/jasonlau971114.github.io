"""Read telemetry frames from standard input and emit validated JSON lines."""

import json
import re
import sys

FRAME = re.compile(r"ADC=([0-9]{1,4}),STATUS=(OK|LOW|HIGH)")


def parse_frame(line: str) -> dict:
    match = FRAME.fullmatch(line.rstrip("\r\n"))
    if match is None:
        raise ValueError("invalid frame format")
    count, status = match.groups()
    adc_count = int(count)
    if not 0 <= adc_count <= 4095:
        raise ValueError("ADC count is outside the 12-bit range")
    return {"adc_count": adc_count, "status": status}


if __name__ == "__main__":
    failed = False
    for number, line in enumerate(sys.stdin, start=1):
        try:
            print(json.dumps(parse_frame(line)))
        except ValueError as error:
            print(f"Line {number}: {error}", file=sys.stderr)
            failed = True
    sys.exit(int(failed))
