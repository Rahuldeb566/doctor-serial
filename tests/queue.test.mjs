import { test } from "node:test";
import assert from "node:assert/strict";
import { api, waitInfo, normalizePhone } from "../src/api.ts";

test("Accept local digits and international Bangladesh prefix", () => {
  assert.equal(normalizePhone("+৮৮ ০১৭০০-০০০০০০"), "01700000000");
});
test("Full session rejects bookings; cancelling releases one place without recycling serials", async () => {
  const book = () => api.book(2, "Test", "01700000000", true);
  await assert.rejects(book(), /No serials/);
  await api.update(2, 14, { status: "Cancelled" });
  assert.equal((await api.doctors())[2].left, 1);
  assert.equal(await book(), 16);
  await assert.rejects(book(), /No serials/);
});
test("Progress, delay, reminders and check-in are independent of attendance confirmation", async () => {
  const session = async () => (await api.doctors())[1];
  const n = await api.book(1, "Test", "01700000000", true);
  const estimate = async () => waitInfo(await session(), n);
  assert.deepEqual(await estimate(), { ahead: 7, minutes: 70, stage: "wait" });
  await api.delay(1, 0);
  await api.advance(1, false);
  await api.advance(1, true);
  assert.deepEqual(await estimate(), { ahead: 5, minutes: 30, stage: "prepare" });
  await api.update(1, n, { confirmed: true });
  assert.equal((await session()).patients[n - 1].status, "Waiting");
  await api.update(1, 7, { status: "Cancelled" });
  await api.advance(1, false);
  assert.deepEqual(await estimate(), { ahead: 3, minutes: 20, stage: "arrive" });
  await api.update(1, 4, { status: "Checked in" });
  assert.equal((await estimate()).ahead, 4);
});
