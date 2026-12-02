macro_rules! bundled_wavs {
    ($name:expr, $($file:literal),+ $(,)?) => {
        match $name {
            $($file => Some(include_bytes!(concat!("../content/audio/", $file)).as_slice()),)+
            _ => None,
        }
    };
}

pub fn wav(name: &str) -> Option<&'static [u8]> {
    bundled_wavs!(
        name,
        "arts-g12-strength-01.wav",
        "arts-g12-strength-02.wav",
        "arts-g12-pitch-01.wav",
        "arts-g12-pitch-02.wav",
        "arts-g12-tempo-01.wav",
        "arts-g12-tempo-02.wav",
        "arts-g12-timbre-01.wav",
        "arts-g12-timbre-02.wav",
        "arts-g12-pulse-01.wav",
        "arts-g12-pulse-02.wav",
        "arts-g35-contour-01.wav",
        "arts-g35-contour-02.wav",
        "arts-g35-dynamics-01.wav",
        "arts-g35-dynamics-02.wav",
        "arts-g35-form-01.wav",
        "arts-g35-form-02.wav",
        "arts-g35-layers-01.wav",
        "arts-g35-layers-02.wav",
        "arts-g67-offbeat-01.wav",
        "arts-g67-offbeat-02.wav",
        "arts-g67-motif-01.wav",
        "arts-g67-motif-02.wav",
        "arts-g67-entry-01.wav",
        "arts-g67-entry-02.wav",
        "arts-g89-theme-01.wav",
        "arts-g89-theme-02.wav",
        "arts-g11-ensemble-balance.wav",
        "arts-g11-audio-seam.wav",
        "arts-g11-shared-melody.wav",
        "arts-g11-compare-phrase-density.wav",
        "arts-g11-recognize-rescaled-rhythm.wav",
        "arts-g11-local-note-timing.wav",
        "arts-g11-string-attack-and-sustain.wav",
        "english-reservation-01.wav",
        "english-reservation-02.wav",
        "english-junior-spelling-club-card.wav",
        "english-junior-spelling-name-tag.wav",
        "english-prep-listen-book.wav",
        "english-prep-listen-cat-ball.wav",
        "english-prep-listen-circle-blue.wav",
        "english-prep-listen-cup-spoon.wav",
        "english-prep-listen-duck-scarf.wav",
        "english-prep-listen-stand-clap.wav",
        "english-quality-primary-greeting.wav",
        "english-quality-primary-new-partner.wav",
        "english-quality-primary-praise.wav",
        "english-quality-upper-club-time.wav",
        "english-quality-upper-visitor-update.wav",
        "english-pep6-upper-allowance-decide-need-basic.wav",
        "english-pep6-upper-allowance-decide-need-transfer.wav",
        "english-pep6-upper-allowance-listen-amount-basic.wav",
        "english-pep6-upper-allowance-listen-amount-transfer.wav",
        "english-pep6-upper-earth-moon-sun-fact-card-basic.wav",
        "english-pep6-upper-earth-moon-sun-fact-card-transfer.wav",
        "english-pep6-upper-energy-action-listen-basic.wav",
        "english-pep6-upper-energy-action-listen-transfer.wav",
        "english-pep6-upper-energy-project-question-basic.wav",
        "english-pep6-upper-energy-project-question-transfer.wav",
        "english-pep6-upper-energy-talk-outline-listen-basic.wav",
        "english-pep6-upper-energy-talk-outline-listen-transfer.wav",
        "english-pep6-upper-event-photo-plan-listen-basic.wav",
        "english-pep6-upper-event-photo-plan-listen-transfer.wav",
        "english-pep6-upper-event-role-and-reaction-transfer.wav",
        "english-pep6-upper-event-role-and-reaction.wav",
        "english-pep6-upper-festival-past-transfer.wav",
        "english-pep6-upper-festival-past-yes-basic.wav",
        "english-pep6-upper-health-stated-and-planned-basic.wav",
        "english-pep6-upper-health-stated-and-planned-transfer.wav",
        "english-pep6-upper-museum-revision-retell-basic.wav",
        "english-pep6-upper-museum-revision-retell-transfer.wav",
        "english-pep6-upper-planet-evidence-listen-basic.wav",
        "english-pep6-upper-planet-evidence-transfer.wav",
        "english-pep6-upper-space-view-listen-basic.wav",
        "english-pep6-upper-space-view-listen-transfer.wav",
        "english-pep6-upper-trip-habit-first.wav",
        "english-pep6-upper-trip-habit-new-place.wav",
        "english-pep6-upper-trip-place-activity-basic.wav",
        "english-pep6-upper-trip-place-activity-transfer.wav",
        "english-pep6-upper-wellbeing-class-talk-basic.wav",
        "english-pep6-upper-wellbeing-class-talk-transfer.wav",
        "english-case-family-album-count.wav",
        "english-case-family-job-role.wav",
        "english-case-chores-week-plan.wav",
        "english-case-chores-new-invitation.wav",
        "english-case-chores-phone-routine.wav",
        "english-case-chores-phone-cousin.wav",
        "english-case-river-first-report.wav",
        "english-case-river-follow-up.wav",
        "english-case-picnic-call-first.wav",
        "english-case-picnic-change-call.wav",
        "english-case-picnic-transfer-activity.wav",
        "english-two-artists-requests.wav",
        "english-upper-model-meaning-group.wav",
        "english-upper-model-question-reply.wav",
        "english-upper-model-split-location.wav",
        "english-upper-retell-from-a-card.wav",
        "english-context-infer-muffled.wav",
        "english-context-infer-unlit.wav",
        "english-focus-colour-or-day.wav",
        "english-focus-person-or-object.wav",
        "english-implied-intent-01.wav",
        "english-implied-intent-02.wav",
        "english-junior-instructions-01.wav",
        "english-junior-instructions-02.wav",
        "english-listen-map-01.wav",
        "english-listen-map-02.wav",
        "english-oral-story-chain-01.wav",
        "english-oral-story-chain-02.wav",
        "english-phon-clusters-l.wav",
        "english-phon-clusters-mixed.wav",
        "english-phon-clusters-pr-qu.wav",
        "english-phon-clusters-s.wav",
        "english-phon-clusters-three.wav",
        "english-phon-consonants-ch.wav",
        "english-phon-consonants-sh.wav",
        "english-phon-consonants-th.wav",
        "english-phon-initial-m.wav",
        "english-phon-initial-p.wav",
        "english-phon-intonation-at-nine.wav",
        "english-phon-intonation-room-three.wav",
        "english-phon-letters-abcde.wav",
        "english-phon-letters-fghij.wav",
        "english-phon-letters-klmno.wav",
        "english-phon-letters-pqrst.wav",
        "english-phon-letters-replace-last.wav",
        "english-phon-letters-replace-middle.wav",
        "english-phon-letters-uvwxyz.wav",
        "english-phon-link-pick-it-up.wav",
        "english-phon-link-turn-on.wav",
        "english-phon-rhythm-bag-shelf.wav",
        "english-phon-rhythm-map-gate.wav",
        "english-phon-stop-blackboard.wav",
        "english-phon-stop-picture.wav",
        "english-phon-vowels-ee.wav",
        "english-phon-vowels-oa.wav",
        "english-phon-vowels-ou.wav",
        "english-phon-weak-and.wav",
        "english-phon-weak-to.wav",
        "english-phrase-groups-01.wav",
        "english-phrase-groups-02.wav",
        "english-primary-actions-01.wav",
        "english-primary-actions-02.wav",
        "english-school-notice-01.wav",
        "english-school-notice-02.wav",
        "english-senior-clarification-01.wav",
        "english-senior-definition-01.wav",
        "english-senior-definition-02.wav",
        "english-senior-talk-01.wav",
        "english-spoken-pause-01.wav",
        "english-spoken-pause-02.wav",
        "english-student-bulletin-01.wav",
        "english-student-bulletin-02.wav",
        "english-weather-change-01.wav",
        "english-weather-change-02.wav",
        "english-word-beats-01.wav",
        "english-word-beats-02.wav",
        "chinese-instruction-01.wav",
        "chinese-instruction-02.wav",
        "chinese-instruction-03.wav",
        "chinese-instruction-04.wav",
        "chinese-story-01.wav",
        "chinese-story-02.wav",
        "chinese-story-03.wav",
        "chinese-story-04.wav",
    )
}

pub fn byte_range(spec: &str, len: usize) -> Option<std::ops::Range<usize>> {
    let (first, last) = spec.split_once('-')?;
    let number = |s: &str| {
        if !s.bytes().all(|b| b.is_ascii_digit()) {
            return None;
        }
        s.parse::<usize>().ok()
    };
    let (start, end) = if first.is_empty() {
        (len.saturating_sub(number(last)?), len)
    } else {
        let end = if last.is_empty() {
            len
        } else {
            number(last)?.saturating_add(1).min(len)
        };
        (number(first)?, end)
    };
    (start < end).then_some(start..end)
}

#[cfg(test)]
mod tests {
    use super::byte_range;

    #[test]
    fn audio_byte_ranges_cover_probes_seeks_and_unsatisfiable_requests() {
        assert_eq!(byte_range("0-1", 80), Some(0..2));
        assert_eq!(byte_range("75-", 80), Some(75..80));
        assert_eq!(byte_range("75-120", 80), Some(75..80));
        assert_eq!(byte_range("-5", 80), Some(75..80));
        assert_eq!(byte_range("-100", 80), Some(0..80));
        for spec in ["80-", "9-2", "-0", "-", "+2-5"] {
            assert_eq!(byte_range(spec, 80), None);
        }
    }
}
