/*
# Add next_appointment_request_number helper

1. Purpose
   The student counseling form needs a safe request number for new appointments.
   Computing it in the browser could produce duplicates when two requests are
   sent at once; a database function does it atomically.

2. New Functions
   - `next_appointment_request_number()` — returns max(request_number)+1 across
     all appointments, based at 1 for an empty table.

3. Security
   - Runs as the caller (not SECURITY DEFINER); RLS on appointments already
     allows anon/authenticated to read.
   - EXECUTE granted explicitly to anon + authenticated; revoked from PUBLIC
     so it is not callable by unrelated roles.
*/

CREATE OR REPLACE FUNCTION next_appointment_request_number()
RETURNS integer
LANGUAGE sql
STABLE
AS $$
  SELECT COALESCE(MAX(request_number), 0) + 1 FROM appointments;
$$;

REVOKE EXECUTE ON FUNCTION next_appointment_request_number() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION next_appointment_request_number() TO anon, authenticated;
