"""Inspect a toy spectral feature; the line is not an element identification."""

wavelength_nm = 656.0
photon_energy_ev = 1240.0 / wavelength_nm
band = "ultraviolet" if wavelength_nm < 380 else "visible" if wavelength_nm < 750 else "infrared"
print(f"wavelength: {wavelength_nm:.1f} nm")
print(f"band: {band}")
print(f"photon-energy proxy: {photon_energy_ev:.3f} eV")
print("boundary: calibration, response and reference spectra are absent")
