# Discoveries and Cargo Load

This page contains spoilers. These are offline regression checks for the private KIS revision. Each starts a fresh Chromium guest on an isolated loopback port. No child accounts or public saves are used.

Use Python with Playwright and a locally installed Chromium. From the revision folder, point the script at the rebuilt guest.

```sh
python discover-tests/walk.py Station.html station
python discover-tests/walk.py Station.html gear --portrait --reduced
python discover-tests/walk.py Station.html cargo
python discover-tests/walk.py Station.html old
python discover-tests/walk.py Station.html join --portrait
```

- **station** walks through all 18 discoveries, checks chart stars and six distinct discovery rewards, and earns a separate Cargo card. It uses the guest's locker number and solves Cargo from the weights on screen.
- **gear** starts with the spare fuse, tries it on the wrong target, repairs the drone and follows the chair, cargo and Power routes. It checks that the installed fuse stays out of the Bag after reload.
- **cargo** taps the blocked door, scale and crates. It restores a partial selection, rejects a wrong total, sends the load, revisits the four remaining crates and walks to Power and back.
- **old** supplies a synthetic older save with 11 proven finds, one existing reward and two missing ones. It also checks an older partial load with the cadet and robot standing where the new trolley goes.
- **join** supplies a Bag with eight objects. It tries a wrong pair, joins and unties the right pair, and uses the resulting tool at the well.

These guided journeys use touch controls and wait for the reading cards. They check saved state and locate targets by room coordinates.

[Touch test results](results.txt) · [Chart after 11 finds](map.jpg) · [Power lights on](lit.jpg) · [Before loading](eleven.jpg) · [After sending seven](four.jpg)

The chart and Power pictures show the room work in isolation. The cargo pictures include the shared controls. For fresh screenshots add `--shots` followed by an output directory.
