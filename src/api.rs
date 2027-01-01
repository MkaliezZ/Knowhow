use crate::catalog::{AnswerKey, Catalog, Filter};
use crate::diagnosis::{
    PracticeKind, PracticeSelection, ReadingSelection, Session, Submission, VisibleQuestion,
    practice_entries,
};
use anyhow::{Context, Result, ensure};
use axum::extract::{Path, Query, State};
use axum::http::{HeaderMap, StatusCode, Uri, header};
use axum::response::{Html, IntoResponse, Redirect, Response};
use axum::routing::{get, post};
use axum::{Json, Router};
use rusqlite::{Connection, OptionalExtension};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::BTreeMap;
use std::path;
use std::sync::{Arc, Mutex};
use uuid::Uuid;

struct Shared {
    graph: Catalog,
    db: Mutex<Connection>,
    share_qr: Value,
    source_url: String,
}

type App = Arc<Shared>;
type Api<T = Json<Value>> = std::result::Result<T, ApiError>;

struct ApiError(StatusCode, String);

impl ApiError {
    fn missing() -> Self {
        Self(StatusCode::NOT_FOUND, "没有找到该记录".into())
    }
    fn invalid(message: impl Into<String>) -> Self {
        Self(StatusCode::BAD_REQUEST, message.into())
    }
    fn unavailable(error: impl std::fmt::Display) -> Self {
        eprintln!("学习库数据库错误 {error}");
        Self(StatusCode::INTERNAL_SERVER_ERROR, "学习记录暂不可用".into())
    }
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        (self.0, Json(json!({"error": self.1}))).into_response()
    }
}

async fn study_subject(Path(name): Path<String>) -> Result<impl IntoResponse, StatusCode> {
    let script: &'static [u8] = match name.as_str() {
        "english.js" => include_bytes!("../handoff/R833/study/english.js"),
        "math.js" => {
            // Preserve the archived R833 bundle but serve its corrected explanation.
            static MATH: std::sync::LazyLock<String> = std::sync::LazyLock::new(|| {
                include_str!("../handoff/R833/study/math.js").replace(
                    "第一式只含 x，整理后仍有 4x²；第二式有两个未知数，第三式平方项抵消。",
                    include_str!("../handoff/R859/quadratic.txt").trim(),
                )
            });
            MATH.as_bytes()
        }
        "physics.js" => include_bytes!("../handoff/R833/study/physics.js"),
        "chemistry.js" => include_bytes!("../handoff/R833/study/chemistry.js"),
        "biology.js" => include_bytes!("../handoff/R833/study/biology.js"),
        "science.js" => include_bytes!("../handoff/R833/study/science.js"),
        "geography.js" => include_bytes!("../handoff/R841/study/geography.js"),
        "history.js" => include_bytes!("../handoff/R841/study/history.js"),
        "civics.js" => include_bytes!("../handoff/R841/study/civics.js"),
        _ => return Err(StatusCode::NOT_FOUND),
    };
    Ok(([("Content-Type", "text/javascript; charset=utf-8")], script))
}

pub fn router(graph: Catalog, path: &path::Path) -> Result<Router> {
    let source_url =
        std::env::var("KNOWHOW_SOURCE_URL").unwrap_or_else(|_| env!("CARGO_PKG_REPOSITORY").into());
    let source = source_url
        .parse::<Uri>()
        .context("KNOWHOW_SOURCE_URL must be an HTTP or HTTPS URL")?;
    ensure!(
        matches!(source.scheme_str(), Some("http" | "https")) && source.host().is_some(),
        "KNOWHOW_SOURCE_URL must be an HTTP or HTTPS URL"
    );
    let db = Connection::open(path)?;
    db.execute_batch(
        "PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;
        CREATE TABLE IF NOT EXISTS learner (
            id TEXT PRIMARY KEY,
            nickname TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS diagnosis (
            id TEXT PRIMARY KEY,
            learner_id TEXT NOT NULL REFERENCES learner(id),
            body TEXT NOT NULL,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS diagnosis_by_learner ON diagnosis(learner_id, updated_at);",
    )?;
    let share_target = std::env::var("JENNY_KNOWLEDGE_SHARE_URL")
        .unwrap_or_else(|_| "https://github.com/MkaliezZ/Knowhow".into());
    let share_qr = share_qr(&share_target)?;
    Ok(Router::new()
        .route(
            "/",
            get(|| async { Html(include_str!("../ui/index.html")) }),
        )
        .route(
            "/source",
            get(|State(app): State<App>| async move { Redirect::temporary(&app.source_url) }),
        )
        .route(
            "/style.css",
            get(|| async {
                (
                    [("Content-Type", "text/css; charset=utf-8")],
                    concat!(
                        include_str!("../ui/style.css"),
                        "\n",
                        include_str!("../ui/study.css"),
                        "\n",
                        include_str!("../handoff/R847/practice.css"),
                        "\n",
                        include_str!("../handoff/R848/labs.css"),
                        "\n",
                        include_str!("../ui/academy.css"),
                        "\n",
                        include_str!("../handoff/R849/terrain.css"),
                        "\n",
                        include_str!("../handoff/R849/moon.css"),
                        "\n",
                        include_str!("../handoff/R849/layers.css"),
                        "\n",
                        include_str!("../handoff/R849/lens.css"),
                        "\n",
                        include_str!("../handoff/R849/compare.css"),
                        "\n",
                        include_str!("../handoff/R849/math.css"),
                        "\n",
                        include_str!("../handoff/R849/projects.css"),
                        "\n",
                        include_str!("../handoff/R849/circuit.css"),
                        "\n",
                        include_str!("../handoff/R849/cell.css"),
                        "\n",
                        include_str!("../handoff/R849/coach.css"),
                        "\n",
                        include_str!("../handoff/R849/it.css"),
                        "\n",
                        include_str!("../handoff/R849/atlas.css"),
                        "\n",
                        include_str!("../handoff/R849/art.css"),
                        "\n",
                        include_str!("../handoff/R849/mechanics.css"),
                        "\n",
                        include_str!("../handoff/R849/workshops.css"),
                        "\n",
                        include_str!("../handoff/R850/listening.css"),
                        "\n",
                        include_str!("../handoff/R850/pictures.css"),
                        "\n",
                        include_str!("../handoff/R850/history.css"),
                        "\n",
                        include_str!("../handoff/R850/physics.css"),
                        "\n",
                        include_str!("../handoff/R850/particles.css"),
                        "\n",
                        include_str!("../handoff/R851/numbers.css"),
                        "\n",
                        include_str!("../handoff/R851/language.css"),
                        "\n",
                        include_str!("../handoff/R851/earth.css"),
                        "\n",
                        include_str!("../handoff/R851/life.css"),
                        "\n",
                        include_str!("../handoff/R852/forces.css"),
                        "\n",
                        include_str!("../handoff/R852/matter.css"),
                        "\n",
                        include_str!("../handoff/R852/sources.css"),
                        "\n",
                        include_str!("../handoff/R852/studio.css"),
                        "\n",
                        include_str!("../handoff/R853/atlasplus.css"),
                        "\n",
                        include_str!("../handoff/R853/organisms.css"),
                        "\n",
                        include_str!("../handoff/R853/forum.css"),
                        "\n",
                        include_str!("../handoff/R853/field.css"),
                        "\n",
                        include_str!("../handoff/R854/physics.css"),
                        "\n",
                        include_str!("../handoff/R854/cellplus.css"),
                        "\n",
                        include_str!("../handoff/R854/guided.css"),
                        "\n",
                        include_str!("../handoff/R855/mathplus.css"),
                        "\n",
                        include_str!("../handoff/R855/geometry.css"),
                        "\n",
                        include_str!("../handoff/R855/englishplus.css"),
                        "\n",
                        include_str!("../handoff/R856/optics.css"),
                        "\n",
                        include_str!("../handoff/R856/chemplus.css"),
                        "\n",
                        include_str!("../handoff/R856/historyplus.css"),
                        "\n",
                        include_str!("../handoff/R857/artsplus.css"),
                        "\n",
                        include_str!("../handoff/R857/sportplus.css"),
                        "\n",
                        include_str!("../handoff/R857/laborplus.css"),
                        "\n",
                        include_str!("../handoff/R858/itplus.css"),
                        "\n",
                        include_str!("../handoff/R858/sportmore.css"),
                        "\n",
                        include_str!("../handoff/R858/mechanics.css"),
                        "\n",
                        include_str!("../handoff/R859/artsmore.css"),
                        "\n",
                        include_str!("../handoff/R859/algebra.css"),
                        "\n",
                        include_str!("../handoff/R859/timetable.css"),
                        "\n",
                        include_str!("../handoff/R860/geoplus.css"),
                        "\n",
                        include_str!("../handoff/R860/numbers.css"),
                        "\n",
                        include_str!("../handoff/R860/englishmore.css"),
                        "\n",
                        include_str!("../handoff/R861/physics.css"),
                        "\n",
                        include_str!("../handoff/R861/maths.css"),
                        "\n",
                        include_str!("../handoff/R861/human.css"),
                        "\n",
                        include_str!("../handoff/R862/physical.css"),
                        "\n",
                        include_str!("../handoff/R862/geometry.css"),
                        "\n",
                        include_str!("../handoff/R862/plants.css"),
                        "\n",
                        include_str!("../handoff/R862/chem.css"),
                        "\n",
                        include_str!("../handoff/R863/chemistry.css"),
                        "\n",
                        include_str!("../handoff/R863/maths.css"),
                        "\n",
                        include_str!("../handoff/R863/reading.css"),
                        "\n",
                        include_str!("../handoff/R863/discovery.css"),
                        "\n",
                        include_str!("../handoff/R864/biology.css"),
                        "\n",
                        include_str!("../handoff/R864/maths.css"),
                        "\n",
                        include_str!("../handoff/R864/reading.css"),
                        "\n",
                        include_str!("../handoff/R865/history.css"),
                        "\n",
                        include_str!("../handoff/R865/maths.css"),
                        "\n",
                        include_str!("../handoff/R865/reading.css"),
                        "\n",
                        include_str!("../handoff/R866/civics.css"),
                        "\n",
                        include_str!("../handoff/R866/maths.css"),
                        "\n",
                        include_str!("../handoff/R866/reading.css"),
                        "\n",
                        include_str!("../handoff/R867/human.css"),
                        "\n",
                        include_str!("../handoff/R867/maths.css"),
                        "\n",
                        include_str!("../handoff/R867/reading.css"),
                        "\n",
                        include_str!("../handoff/R868/other.css"),
                        "\n",
                        include_str!("../handoff/R868/maths.css"),
                        "\n",
                        include_str!("../handoff/R868/reading.css"),
                        "\n",
                        include_str!("../handoff/R869/atlas.css"),
                        "\n",
                        include_str!("../handoff/R869/maths.css"),
                        "\n",
                        include_str!("../handoff/R869/reading.css"),
                        "\n",
                        include_str!("../handoff/R870/history.css"),
                        "\n",
                        include_str!("../handoff/R870/maths.css"),
                        "\n",
                        include_str!("../handoff/R870/reading.css"),
                        "\n",
                        include_str!("../handoff/R871/lab.css"),
                        "\n",
                        include_str!("../handoff/R871/maths.css"),
                        "\n",
                        include_str!("../handoff/R871/reading.css"),
                        "\n",
                        include_str!("../handoff/R872/civics.css"),
                        "\n",
                        include_str!("../handoff/R872/atlas.css"),
                        "\n",
                        include_str!("../handoff/R872/reading.css"),
                        "\n",
                        include_str!("../handoff/R873/history.css"),
                        "\n",
                        include_str!("../handoff/R873/biology.css"),
                        "\n",
                        include_str!("../handoff/R873/reading.css"),
                        "\n",
                        include_str!("../handoff/R874/chemistry.css"),
                        "\n",
                        include_str!("../handoff/R874/science.css"),
                        "\n",
                        include_str!("../handoff/R874/practice.css"),
                        "\n",
                        include_str!("../handoff/R875/history.css"),
                        "\n",
                        include_str!("../handoff/R875/biology.css"),
                        "\n",
                        include_str!("../handoff/R875/civics.css"),
                        "\n",
                        include_str!("../handoff/R876/physics.css"),
                        "\n",
                        include_str!("../handoff/R876/science.css"),
                        "\n",
                        include_str!("../handoff/R876/civics.css"),
                        "\n",
                        include_str!("../handoff/R877/geography.css"),
                        "\n",
                        include_str!("../handoff/R877/chemistry.css"),
                        "\n",
                        include_str!("../handoff/R877/compare.css"),
                        "\n",
                        include_str!("../handoff/R878/physics.css"),
                        "\n",
                        include_str!("../handoff/R878/biology.css"),
                        "\n",
                        include_str!("../handoff/R879/math.css"),
                        "\n",
                        include_str!("../handoff/R879/chemistry.css"),
                        "\n",
                        include_str!("../handoff/R880/science.css"),
                        "\n",
                        include_str!("../handoff/R880/english.css"),
                        "\n",
                        include_str!("../handoff/R881/geography.css"),
                        "\n",
                        include_str!("../handoff/R881/evidence.css"),
                        "\n",
                        include_str!("../handoff/R882/cases.css"),
                        "\n",
                        include_str!("../handoff/R882/digital.css"),
                        "\n",
                        include_str!("../handoff/R882/storyboards.css"),
                        "\n",
                        include_str!("../handoff/R883/geography.css"),
                        "\n",
                        include_str!("../handoff/R883/physics.css"),
                        "\n",
                        include_str!("../handoff/R883/models.css"),
                        "\n",
                        include_str!("../handoff/R884/biology.css"),
                        "\n",
                        include_str!("../handoff/R884/chemistry.css"),
                        "\n",
                        include_str!("../handoff/R884/studio.css"),
                        "\n",
                        include_str!("../handoff/R885/history.css"),
                        "\n",
                        include_str!("../handoff/R885/world.css"),
                        "\n",
                        include_str!("../handoff/R885/science.css"),
                        "\n",
                        include_str!("../handoff/R885/remaining.css"),
                        "\n",
                        include_str!("../handoff/R886/civics.css"),
                        "\n",
                        include_str!("../handoff/R886/art.css"),
                        "\n",
                        include_str!("../handoff/R886/reading.css"),
                        "\n",
                        include_str!("../handoff/R886/lessons.css"),
                        "\n",
                        include_str!("../handoff/R887/civicmore.css"),
                        "\n",
                        include_str!("../handoff/R887/reading.css"),
                        "\n",
                        include_str!("../handoff/R887/lessons.css"),
                        "\n",
                        include_str!("../handoff/R888/civicmore.css"),
                        "\n",
                        include_str!("../handoff/R888/reading.css"),
                        "\n",
                        include_str!("../handoff/R888/pages.css"),
                        "\n",
                        include_str!("../handoff/R889/nature.css"),
                        "\n",
                        include_str!("../handoff/R889/math.css"),
                        "\n",
                        include_str!("../handoff/R890/human.css"),
                        "\n",
                        include_str!("../handoff/R890/math.css"),
                        "\n",
                        include_str!("../handoff/R891/stats.css"),
                        "\n",
                        include_str!("../handoff/R891/quantity.css"),
                        "\n",
                        include_str!("../handoff/R892/lingua.css"),
                        "\n",
                        include_str!("../handoff/R892/inquiry.css"),
                        "\n",
                        include_str!("../handoff/R893/evidence.css"),
                        "\n",
                        include_str!("../handoff/R893/mechanism.css"),
                        "\n",
                        include_str!("../handoff/R894/passage.css"),
                        "\n",
                        include_str!("../handoff/R894/explorer.css"),
                        "\n",
                        include_str!("../handoff/R895/narrative.css"),
                        "\n",
                        include_str!("../handoff/R895/field.css"),
                        "\n",
                        include_str!("../handoff/R895/records.css"),
                        "\n",
                        include_str!("../handoff/R896/source.css"),
                        "\n",
                        include_str!("../handoff/R896/horizon.css"),
                        "\n",
                        include_str!("../handoff/R896/records.css"),
                        "\n",
                        include_str!("../handoff/R897/scenes.css"),
                        "\n",
                        include_str!("../handoff/R897/spectrum.css"),
                        "\n",
                        include_str!("../handoff/R897/records.css"),
                        "\n",
                        include_str!("../handoff/R898/contrast.css"),
                        "\n",
                        include_str!("../handoff/R898/kinetic.css"),
                        "\n",
                        include_str!("../handoff/R898/records.css"),
                        "\n",
                        include_str!("../handoff/R899/meaning.css"),
                        "\n",
                        include_str!("../handoff/R899/motion.css"),
                        "\n",
                        include_str!("../handoff/R899/records.css"),
                        "\n",
                        include_str!("../handoff/R900/dialogue.css"),
                        "\n",
                        include_str!("../handoff/R900/wave.css"),
                        "\n",
                        include_str!("../handoff/R901/evidenceplus.css"),
                        "\n",
                        include_str!("../handoff/R901/force.css")
                    ),
                )
            }),
        )
        .route(
            "/app.js",
            get(|| async {
                (
                    [("Content-Type", "text/javascript; charset=utf-8")],
                    include_str!("../ui/app.js"),
                )
            }),
        )
        .route(
            "/review-r830.html",
            get(|| async { Html(include_str!("../handoff/R830/review-r830.html")) }),
        )
        .route(
            "/science-index.html",
            get(|| async {
                Html(concat!(
                    include_str!("../ui/science-index.html"),
                    include_str!("../handoff/R831/standards.json"),
                    ");</script></html>\n"
                ))
            }),
        )
        .route("/study/{name}", get(study_subject))
        .route(
            "/concepts.js",
            get(|| async {
                (
                    [("Content-Type", "text/javascript; charset=utf-8")],
                    concat!(
                        include_str!("../ui/study-art.js"),
                        "\n",
                        include_str!("../handoff/R849/lens.js"),
                        "\n",
                        include_str!("../ui/academy.js"),
                        "\n",
                        include_str!("../ui/math-labs.js"),
                        "\n",
                        include_str!("../ui/english-labs.js"),
                        "\n",
                        include_str!("../ui/physics-labs.js"),
                        "\n",
                        include_str!("../ui/biology-labs.js"),
                        "\n",
                        include_str!("../ui/chemistry-labs.js"),
                        "\n",
                        include_str!("../ui/study.js"),
                        "\n",
                        include_str!("../ui/review.js"),
                        "\n",
                        include_str!("../ui/recheck.js"),
                        "\n",
                        include_str!("../handoff/R835/register.js"),
                        "\nregisterR835({physics:",
                        include_str!("../content/standards/r835-physics.json"),
                        ",chemistry:",
                        include_str!("../content/standards/r835-chemistry.json"),
                        ",biology:",
                        include_str!("../content/standards/r835-biology.json"),
                        ",science:",
                        include_str!("../content/standards/r835-science.json"),
                        ",\"science-legacy\":",
                        include_str!("../content/standards/r835-science-legacy.json"),
                        "},",
                        include_str!("../handoff/R835/links.json"),
                        ");",
                        "\nfor (const [name, rows] of Object.entries({physics:",
                        include_str!("../content/standards/r834-physics-details.json"),
                        ",chemistry:",
                        include_str!("../content/standards/r834-chemistry-details.json"),
                        ",biology:",
                        include_str!("../content/standards/r834-biology-details.json"),
                        ",science:",
                        include_str!("../content/standards/r834-science-details.json"),
                        "})) window.studyData.find(d=>d.name===name).details.push(...rows);",
                        "\n",
                        include_str!("../handoff/R836/register.js"),
                        "\nregisterR836(",
                        include_str!("../content/standards/r836.json"),
                        ");",
                        "\n",
                        include_str!("../handoff/R837/register.js"),
                        "\nregisterR837(",
                        include_str!("../content/standards/r837.json"),
                        ");",
                        "\n",
                        include_str!("../handoff/R838/register.js"),
                        "\n",
                        include_str!("../handoff/R839/register.js"),
                        "\n",
                        include_str!("../handoff/R841/register.js"),
                        "\n",
                        include_str!("../handoff/R842/register.js"),
                        "\n",
                        include_str!("../handoff/R843/register.js"),
                        "\n",
                        include_str!("../handoff/R844/register.js"),
                        "\n",
                        include_str!("../handoff/R845/register.js"),
                        "\n",
                        include_str!("../handoff/R846/register.js"),
                        "\n",
                        include_str!("../handoff/R847/register.js"),
                        "\n",
                        include_str!("../handoff/R848/vendor/suncalc/suncalc.js"),
                        "\n",
                        include_str!("../handoff/R848/labs.js"),
                        "\n",
                        include_str!("../handoff/R848/register.js"),
                        "\n",
                        "/*\n",
                        include_str!("../handoff/R849/vendor/sortable/LICENSE"),
                        "*/\n",
                        include_str!("../handoff/R849/vendor/sortable/Sortable.min.js"),
                        "\n",
                        include_str!("../handoff/R849/terrain.js"),
                        "\n",
                        include_str!("../handoff/R849/moon.js"),
                        "\n",
                        include_str!("../handoff/R849/layers.js"),
                        "\n",
                        include_str!("../handoff/R849/compare.js"),
                        "\n",
                        include_str!("../handoff/R849/math.js"),
                        "\n",
                        include_str!("../handoff/R849/projects.js"),
                        "\n",
                        include_str!("../handoff/R849/circuit.js"),
                        "\n",
                        include_str!("../handoff/R849/cell.js"),
                        "\n",
                        include_str!("../handoff/R881/guided.js"),
                        "\n",
                        include_str!("../handoff/R881/coach.js"),
                        "\n",
                        include_str!("../handoff/R849/it.js"),
                        "\n",
                        include_str!("../handoff/R849/atlas.js"),
                        "\n",
                        include_str!("../handoff/R849/art.js"),
                        "\n",
                        include_str!("../handoff/R849/mechanics.js"),
                        "\n",
                        include_str!("../handoff/R850/peaks.js"),
                        "\n",
                        include_str!("../handoff/R850/listening.js"),
                        "\n",
                        include_str!("../handoff/R850/pictures.js"),
                        "\n",
                        include_str!("../handoff/R850/history.js"),
                        "\n",
                        include_str!("../handoff/R850/physics.js"),
                        "\n",
                        include_str!("../handoff/R850/particles.js"),
                        "\n",
                        include_str!("../handoff/R851/numbers.js"),
                        "\n",
                        include_str!("../handoff/R851/language.js"),
                        "\n",
                        include_str!("../handoff/R851/earth.js"),
                        "\n",
                        include_str!("../handoff/R851/life.js"),
                        "\n",
                        include_str!("../handoff/R851/civic.js"),
                        "\n",
                        include_str!("../handoff/R851/lessons.js"),
                        "\n",
                        include_str!("../handoff/R852/forces.js"),
                        "\n",
                        include_str!("../handoff/R852/matter.js"),
                        "\n",
                        include_str!("../handoff/R852/sources.js"),
                        "\n",
                        include_str!("../handoff/R852/studio.js"),
                        "\n",
                        include_str!("../handoff/R852/nature.js"),
                        "\n",
                        include_str!("../handoff/R852/newpoints.js"),
                        "\n",
                        include_str!("../handoff/R853/atlasplus.js"),
                        "\n",
                        include_str!("../handoff/R853/organisms.js"),
                        "\n",
                        include_str!("../handoff/R853/forum.js"),
                        "\n",
                        include_str!("../handoff/R853/field.js"),
                        "\n",
                        include_str!("../handoff/R853/inquiry.js"),
                        "\n",
                        include_str!("../handoff/R854/physics.js"),
                        "\n",
                        include_str!("../handoff/R854/cellplus.js"),
                        "\n",
                        include_str!("../handoff/R854/geopoints.js"),
                        "\n",
                        include_str!("../handoff/R855/mathplus.js"),
                        "\n",
                        include_str!("../handoff/R855/geometry.js"),
                        "\n",
                        include_str!("../handoff/R855/englishplus.js"),
                        "\n",
                        include_str!("../handoff/R855/deepen.js"),
                        "\n",
                        include_str!("../handoff/R856/optics.js"),
                        "\n",
                        include_str!("../handoff/R856/chemplus.js"),
                        "\n",
                        include_str!("../handoff/R856/historyplus.js"),
                        "\n",
                        include_str!("../handoff/R856/earthmore.js"),
                        "\n",
                        include_str!("../handoff/R857/artsplus.js"),
                        "\n",
                        include_str!("../handoff/R857/sportplus.js"),
                        "\n",
                        include_str!("../handoff/R857/laborplus.js"),
                        "\n",
                        include_str!("../handoff/R857/primarymore.js"),
                        "\n",
                        include_str!("../handoff/R858/itplus.js"),
                        "\n",
                        include_str!("../handoff/R858/sportmore.js"),
                        "\n",
                        include_str!("../handoff/R858/mechanics.js"),
                        "\n",
                        include_str!("../handoff/R858/expand.js"),
                        "\n",
                        include_str!("../handoff/R859/artsmore.js"),
                        "\n",
                        include_str!("../handoff/R859/algebra.js"),
                        "\n",
                        include_str!("../handoff/R859/timetable.js"),
                        "\n",
                        include_str!("../handoff/R859/learn.js"),
                        "\n",
                        include_str!("../handoff/R860/geoplus.js"),
                        "\n",
                        include_str!("../handoff/R860/numbers.js"),
                        "\n",
                        include_str!("../handoff/R860/englishmore.js"),
                        "\n",
                        include_str!("../handoff/R860/practicemore.js"),
                        "\n",
                        include_str!("../handoff/R861/physics.js"),
                        "\n",
                        include_str!("../handoff/R861/maths.js"),
                        "\n",
                        include_str!("../handoff/R861/human.js"),
                        "\n",
                        include_str!("../handoff/R861/topics.js"),
                        "\n",
                        include_str!("../handoff/R861/itextra.js"),
                        "\n",
                        include_str!("../handoff/R862/physical.js"),
                        "\n",
                        include_str!("../handoff/R862/geometry.js"),
                        "\n",
                        include_str!("../handoff/R862/plants.js"),
                        "\n",
                        include_str!("../handoff/R862/chem.js"),
                        "\n",
                        include_str!("../handoff/R885/capture.js"),
                        "\n",
                        include_str!("../handoff/R862/topics.js"),
                        "\n",
                        include_str!("../handoff/R863/chemistry.js"),
                        "\n",
                        include_str!("../handoff/R863/maths.js"),
                        "\n",
                        include_str!("../handoff/R863/reading.js"),
                        "\n",
                        include_str!("../handoff/R863/discovery.js"),
                        "\n",
                        include_str!("../handoff/R863/topics.js"),
                        "\n",
                        include_str!("../handoff/R864/biology.js"),
                        "\n",
                        include_str!("../handoff/R864/maths.js"),
                        "\n",
                        include_str!("../handoff/R864/reading.js"),
                        "\n",
                        include_str!("../handoff/R864/topics.js"),
                        "\n",
                        include_str!("../handoff/R885/restore.js"),
                        "\n",
                        include_str!("../handoff/R865/history.js"),
                        "\n",
                        include_str!("../handoff/R865/maths.js"),
                        "\n",
                        include_str!("../handoff/R865/reading.js"),
                        "\n",
                        include_str!("../handoff/R865/variants.js"),
                        "\n",
                        include_str!("../handoff/R865/topics.js"),
                        "\n",
                        include_str!("../handoff/R866/civics.js"),
                        "\n",
                        include_str!("../handoff/R866/maths.js"),
                        "\n",
                        include_str!("../handoff/R866/reading.js"),
                        "\n",
                        include_str!("../handoff/R866/topics.js"),
                        "\n",
                        include_str!("../handoff/R867/human.js"),
                        "\n",
                        include_str!("../handoff/R867/maths.js"),
                        "\n",
                        include_str!("../handoff/R867/reading.js"),
                        "\n",
                        include_str!("../handoff/R867/topics.js"),
                        "\n",
                        include_str!("../handoff/R868/other.js"),
                        "\n",
                        include_str!("../handoff/R868/maths.js"),
                        "\n",
                        include_str!("../handoff/R868/reading.js"),
                        "\n",
                        include_str!("../handoff/R868/topics.js"),
                        "\n",
                        include_str!("../handoff/R869/atlas.js"),
                        "\n",
                        include_str!("../handoff/R869/maths.js"),
                        "\n",
                        include_str!("../handoff/R869/reading.js"),
                        "\n",
                        include_str!("../handoff/R869/topics.js"),
                        "\n",
                        include_str!("../handoff/R870/history.js"),
                        "\n",
                        include_str!("../handoff/R870/maths.js"),
                        "\n",
                        include_str!("../handoff/R870/reading.js"),
                        "\n",
                        include_str!("../handoff/R870/topics.js"),
                        "\n",
                        include_str!("../handoff/R871/lab.js"),
                        "\n",
                        include_str!("../handoff/R871/maths.js"),
                        "\n",
                        include_str!("../handoff/R871/reading.js"),
                        "\n",
                        include_str!("../handoff/R871/topics.js"),
                        "\n",
                        include_str!("../handoff/R872/civics.js"),
                        "\n",
                        include_str!("../handoff/R872/atlas.js"),
                        "\n",
                        include_str!("../handoff/R872/reading.js"),
                        "\n",
                        include_str!("../handoff/R872/topics.js"),
                        "\n",
                        include_str!("../handoff/R873/history.js"),
                        "\n",
                        include_str!("../handoff/R873/biology.js"),
                        "\n",
                        include_str!("../handoff/R873/reading.js"),
                        "\n",
                        include_str!("../handoff/R873/topics.js"),
                        "\n",
                        include_str!("../handoff/R874/chemistry.js"),
                        "\n",
                        include_str!("../handoff/R874/science.js"),
                        "\n",
                        include_str!("../handoff/R874/practice.js"),
                        "\n",
                        include_str!("../handoff/R874/topics.js"),
                        "\n",
                        include_str!("../handoff/R875/history.js"),
                        "\n",
                        include_str!("../handoff/R875/biology.js"),
                        "\n",
                        include_str!("../handoff/R875/civics.js"),
                        "\n",
                        include_str!("../handoff/R875/topics.js"),
                        "\n",
                        include_str!("../handoff/R876/physics.js"),
                        "\n",
                        include_str!("../handoff/R876/science.js"),
                        "\n",
                        include_str!("../handoff/R876/civics.js"),
                        "\n",
                        include_str!("../handoff/R876/topics.js"),
                        "\n",
                        include_str!("../handoff/R877/geography.js"),
                        "\n",
                        include_str!("../handoff/R877/chemistry.js"),
                        "\n",
                        include_str!("../handoff/R877/panzoom.js"),
                        "\n",
                        include_str!("../handoff/R877/compare.js"),
                        "\n",
                        include_str!("../handoff/R877/topics.js"),
                        "\n",
                        include_str!("../handoff/R878/physics.js"),
                        "\n",
                        include_str!("../handoff/R878/biology.js"),
                        "\n",
                        include_str!("../handoff/R878/cases.js"),
                        "\n",
                        include_str!("../handoff/R878/topics.js"),
                        "\n",
                        include_str!("../handoff/R879/math.js"),
                        "\n",
                        include_str!("../handoff/R879/chemistry.js"),
                        "\n",
                        include_str!("../handoff/R879/evidence.js"),
                        "\n",
                        include_str!("../handoff/R879/topics.js"),
                        "\n",
                        include_str!("../handoff/R880/science.js"),
                        "\n",
                        include_str!("../handoff/R880/english.js"),
                        "\n",
                        include_str!("../handoff/R880/reasoning.js"),
                        "\n",
                        include_str!("../handoff/R880/topics.js"),
                        "\n",
                        include_str!("../handoff/R881/geography.js"),
                        "\n",
                        include_str!("../handoff/R881/evidence.js"),
                        "\n",
                        include_str!("../handoff/R881/variants.js"),
                        "\n",
                        include_str!("../handoff/R881/topics.js"),
                        "\n",
                        include_str!("../handoff/R882/cases.js"),
                        "\n",
                        include_str!("../handoff/R882/digital.js"),
                        "\n",
                        include_str!("../handoff/R882/storyboards.js"),
                        "\n",
                        include_str!("../handoff/R882/topics.js"),
                        "\n",
                        include_str!("../handoff/R883/geography.js"),
                        "\n",
                        include_str!("../handoff/R883/physics.js"),
                        "\n",
                        include_str!("../handoff/R883/models.js"),
                        "\n",
                        include_str!("../handoff/R883/topics.js"),
                        "\n",
                        include_str!("../handoff/R884/biology.js"),
                        "\n",
                        include_str!("../handoff/R884/chemistry.js"),
                        "\n",
                        include_str!("../handoff/R884/studio.js"),
                        "\n",
                        include_str!("../handoff/R884/topics.js"),
                        "\n",
                        include_str!("../handoff/R885/history.js"),
                        "\n",
                        include_str!("../handoff/R885/world.js"),
                        "\n",
                        include_str!("../handoff/R885/science.js"),
                        "\n",
                        include_str!("../handoff/R885/remaining.js"),
                        "\n",
                        include_str!("../handoff/R885/timetable.js"),
                        "\n",
                        include_str!("../handoff/R885/topics.js"),
                        "\n",
                        include_str!("../handoff/R886/civics.js"),
                        "\n",
                        include_str!("../handoff/R886/art.js"),
                        "\n",
                        include_str!("../handoff/R886/reading.js"),
                        "\n",
                        include_str!("../handoff/R886/lessons.js"),
                        "\n",
                        include_str!("../handoff/R886/topics.js"),
                        "\n",
                        include_str!("../handoff/R887/civicmore.js"),
                        "\n",
                        include_str!("../handoff/R887/reading.js"),
                        "\n",
                        include_str!("../handoff/R887/lessons.js"),
                        "\n",
                        include_str!("../handoff/R887/topics.js"),
                        "\n",
                        include_str!("../handoff/R888/civicmore.js"),
                        "\n",
                        include_str!("../handoff/R888/reading.js"),
                        "\n",
                        include_str!("../handoff/R888/pages.js"),
                        "\n",
                        include_str!("../handoff/R888/topics.js"),
                        "\n",
                        include_str!("../handoff/R889/nature.js"),
                        "\n",
                        include_str!("../handoff/R889/math.js"),
                        "\n",
                        include_str!("../handoff/R889/topics.js"),
                        "\n",
                        include_str!("../handoff/R890/human.js"),
                        "\n",
                        include_str!("../handoff/R890/math.js"),
                        "\n",
                        include_str!("../handoff/R890/topics.js"),
                        "\n",
                        include_str!("../handoff/R891/stats.js"),
                        "\n",
                        include_str!("../handoff/R891/quantity.js"),
                        "\n",
                        include_str!("../handoff/R891/topics.js"),
                        "\n",
                        include_str!("../handoff/R892/lingua.js"),
                        "\n",
                        include_str!("../handoff/R892/inquiry.js"),
                        "\n",
                        include_str!("../handoff/R892/focus.js"),
                        "\n",
                        include_str!("../handoff/R892/links.js"),
                        "\n",
                        include_str!("../handoff/R892/topics.js"),
                        "\n",
                        include_str!("../handoff/R893/evidence.js"),
                        "\n",
                        include_str!("../handoff/R893/mechanism.js"),
                        "\n",
                        include_str!("../handoff/R893/bridges.js"),
                        "\n",
                        include_str!("../handoff/R893/topics.js"),
                        "\n",
                        include_str!("../handoff/R894/passage.js"),
                        "\n",
                        include_str!("../handoff/R894/explorer.js"),
                        "\n",
                        include_str!("../handoff/R894/records.js"),
                        "\n",
                        include_str!("../handoff/R894/recordlabs.js"),
                        "\n",
                        include_str!("../handoff/R894/bridges.js"),
                        "\n",
                        include_str!("../handoff/R894/topics.js"),
                        "\n",
                        include_str!("../handoff/R895/narrative.js"),
                        "\n",
                        include_str!("../handoff/R895/field.js"),
                        "\n",
                        include_str!("../handoff/R895/records.js"),
                        "\n",
                        include_str!("../handoff/R895/recordlabs.js"),
                        "\n",
                        include_str!("../handoff/R895/bridges.js"),
                        "\n",
                        include_str!("../handoff/R895/topics.js"),
                        "\n",
                        include_str!("../handoff/R896/source.js"),
                        "\n",
                        include_str!("../handoff/R896/horizon.js"),
                        "\n",
                        include_str!("../handoff/R896/records.js"),
                        "\n",
                        include_str!("../handoff/R896/recordlabs.js"),
                        "\n",
                        include_str!("../handoff/R896/bridges.js"),
                        "\n",
                        include_str!("../handoff/R896/topics.js"),
                        "\n",
                        include_str!("../handoff/R897/scenes.js"),
                        "\n",
                        include_str!("../handoff/R897/spectrum.js"),
                        "\n",
                        include_str!("../handoff/R897/records.js"),
                        "\n",
                        include_str!("../handoff/R897/recordlabs.js"),
                        "\n",
                        include_str!("../handoff/R897/bridges.js"),
                        "\n",
                        include_str!("../handoff/R897/topics.js"),
                        "\n",
                        include_str!("../handoff/R898/contrast.js"),
                        "\n",
                        include_str!("../handoff/R898/kinetic.js"),
                        "\n",
                        include_str!("../handoff/R898/records.js"),
                        "\n",
                        include_str!("../handoff/R898/recordlabs.js"),
                        "\n",
                        include_str!("../handoff/R898/topics.js"),
                        "\n",
                        include_str!("../handoff/R899/meaning.js"),
                        "\n",
                        include_str!("../handoff/R899/motion.js"),
                        "\n",
                        include_str!("../handoff/R899/records.js"),
                        "\n",
                        include_str!("../handoff/R899/topics.js"),
                        "\n",
                        include_str!("../handoff/R900/dialogue.js"),
                        "\n",
                        include_str!("../handoff/R900/wave.js"),
                        "\n",
                        include_str!("../handoff/R900/solids.js"),
                        "\n",
                        include_str!("../handoff/R900/records.js"),
                        "\n",
                        include_str!("../handoff/R900/topics.js"),
                        "\n",
                        include_str!("../handoff/R901/evidenceplus.js"),
                        "\n",
                        include_str!("../handoff/R901/force.js"),
                        "\n",
                        include_str!("../handoff/R901/land.js"),
                        "\n",
                        include_str!("../handoff/R901/records.js"),
                        "\n",
                        include_str!("../handoff/R901/topics.js"),
                        "\n",
                        include_str!("../ui/workshops.js"),
                        "\n",
                        include_str!("../handoff/R849/register.js"),
                        "\nconst studyR849=",
                        include_str!("../handoff/R849/data.json"),
                        ";\nstartStudy(",
                        include_str!("../handoff/R832/cards.json"),
                        ", ",
                        include_str!("../handoff/R831/cards.json"),
                        ", ",
                        include_str!("../content/concepts.json"),
                        ", true, registerR848(registerR847(registerR846(registerR845(registerR844(registerR843(registerR842(registerR841(registerR839(registerR838(",
                        include_str!("../content/practice/concept-supplement.json"),
                        ", ",
                        include_str!("../content/standards/r838.json"),
                        "), ",
                        include_str!("../content/standards/r839.json"),
                        "), ",
                        include_str!("../content/standards/r841.json"),
                        ", ",
                        include_str!("../content/standards/r841-practice.json"),
                        "), ",
                        include_str!("../content/standards/r842.json"),
                        "), ",
                        include_str!("../content/standards/r843.json"),
                        ", ",
                        include_str!("../content/standards/r843-practice.json"),
                        ", ",
                        include_str!("../content/standards/r843-humanities.json"),
                        "), ",
                        include_str!("../content/standards/r844.json"),
                        ", ",
                        include_str!("../content/standards/r844-humanities.json"),
                        "), ",
                        include_str!("../content/standards/r845.json"),
                        ", ",
                        include_str!("../content/standards/r845-humanities.json"),
                        "), ",
                        include_str!("../content/standards/r846.json"),
                        ", ",
                        include_str!("../content/standards/r846-humanities.json"),
                        "), ",
                        include_str!("../content/standards/r847.json"),
                        ", ",
                        include_str!("../content/standards/r847-humanities.json"),
                        "), ",
                        include_str!("../content/standards/r848.json"),
                        ", ",
                        include_str!("../content/standards/r848-humanities.json"),
                        "), ",
                        include_str!("../content/practice/grade-concepts.json"),
                        ", withRecheck(",
                        include_str!("../content/standards/r829.json"),
                        ", ",
                        include_str!("../content/standards/r830.json"),
                        "));"
                    ),
                )
            }),
        )
        .route(
            "/essentials.js",
            get(|| async {
                (
                    [("Content-Type", "text/javascript; charset=utf-8")],
                    concat!(
                        include_str!("../ui/essentials.js"),
                        "\nmountEssentials({",
                        "'数学':",
                        include_str!("../content/essentials/math.json"),
                        ",",
                        "'英语':",
                        include_str!("../content/essentials/english.json"),
                        ",",
                        "'科学':",
                        include_str!("../content/essentials/science.json"),
                        ",",
                        "'物理':",
                        include_str!("../content/essentials/physics.json"),
                        ",",
                        "'化学':",
                        include_str!("../content/essentials/chemistry.json"),
                        ",",
                        "'生物':",
                        include_str!("../content/essentials/biology.json"),
                        ",",
                        "'地理':",
                        include_str!("../content/essentials/geography.json"),
                        ",",
                        "'信息科技':",
                        include_str!("../content/essentials/information-technology.json"),
                        ",",
                        "'技术与工程':",
                        include_str!("../content/essentials/technology-engineering.json"),
                        ",",
                        "},",
                        include_str!("../content/essentials/relations.json"),
                        ", true);\n",
                        include_str!("../ui/essential-pages.js"),
                        "\nmountPageSources(",
                        include_str!("../content/textbooks/essential-sources.json"),
                        ");\n",
                        include_str!("../ui/essential-review.js"),
                        "\nmountPracticeReview(",
                        include_str!("../content/textbooks/essential-links.json"),
                        ");"
                    ),
                )
            }),
        )
        .route(
            "/api/practice/early-learning",
            get(|State(app): State<App>| async move {
                Json(crate::early_learning::guide(&app.graph)).into_response()
            }),
        )
        .route(
            "/api/practice/german-french-spanish",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::EUROPEAN_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/japanese-pep-grade7",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::JAPANESE_GRADE7_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/japanese-pep-grade8",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::JAPANESE_GRADE8_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/japanese-pep-grade9",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::JAPANESE_GRADE9_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/japanese-pep-senior-required1",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::JAPANESE_SENIOR_REQUIRED1_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/japanese-russian",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-compulsory-standard",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::RUSSIAN_COMPULSORY,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-grade7-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_GRADE7_UPPER_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-grade7-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_GRADE7_LOWER_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-grade8-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_GRADE8_UPPER_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-grade8-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_GRADE8_LOWER_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-grade9-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_GRADE9_UPPER_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-senior-required1",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_SENIOR_REQUIRED1_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-senior-required2",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_SENIOR_REQUIRED2_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-senior-required3",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_SENIOR_REQUIRED3_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-senior-selective1",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_SENIOR_SELECTIVE1_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-senior-selective2",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_SENIOR_SELECTIVE2_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-senior-selective3",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_SENIOR_SELECTIVE3_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/russian-pep-senior-selective4",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::languages::RUSSIAN_SENIOR_SELECTIVE4_GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/arts-senior-standalone",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::arts_standalone::GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/integrated-practice",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::integrated_practice::GUIDANCE,
                )
            }),
        )
        .route(
            "/api/practice/english-preparatory",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    include_str!("../content/practice/english-preparatory.json"),
                )
            }),
        )
        .route(
            "/api/practice/chinese-senior-references",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_SENIOR_REFERENCES,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade1-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE1_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade1-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE1_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade2-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE2_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade2-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE2_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade3-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE3_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade3-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE3_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade4-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE4_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade4-lower-2019",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE4_LOWER_2019,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade5-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE5_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade5-lower-2019",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE5_LOWER_2019,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade6-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE6_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-primary-pep-grade6-lower-2019",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_PRIMARY_PEP_GRADE6_LOWER_2019,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-pep-grade6-lower-2013",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_PEP_GRADE6_LOWER_2013,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-pep-grade6-lower-project",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_PEP_GRADE6_LOWER_PROJECT,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-jijiao-grade3-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_JIJIAO_GRADE3_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-jijiao-grade3-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_JIJIAO_GRADE3_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-jijiao-grade4-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_JIJIAO_GRADE4_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-jijiao-grade4-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_JIJIAO_GRADE4_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-yilin-grade4-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_YILIN_GRADE4_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-yilin-grade5-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_YILIN_GRADE5_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-yilin-grade5-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_YILIN_GRADE5_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-yilin-grade6-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_YILIN_GRADE6_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-yilin-grade6-lower-2013",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_YILIN_GRADE6_LOWER_2013,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-yilin-grade4-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_YILIN_GRADE4_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-yilin-grade3-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_YILIN_GRADE3_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-yilin-grade3-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_YILIN_GRADE3_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade3-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE3_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade3-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE3_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade4-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE4_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade4-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE4_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade6-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE6_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade6-upper-lexicon",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE6_UPPER_LEXICON,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade5-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE5_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade5-upper-lexicon",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE5_UPPER_LEXICON,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade5-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE5_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-fltrp-grade5-lower-appendices",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_FLTRP_GRADE5_LOWER_APPENDICES,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-jijiao-grade5-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_JIJIAO_GRADE5_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-primary-jijiao-grade6-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_PRIMARY_JIJIAO_GRADE6_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-jijiao-grade7-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_JIJIAO_GRADE7_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-jijiao-grade7-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_JIJIAO_GRADE7_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-jijiao-grade8-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_JIJIAO_GRADE8_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-jijiao-grade9-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_JIJIAO_GRADE9_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-jijiao-grade8-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_JIJIAO_GRADE8_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-yilin-grade9-lower-2013",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_YILIN_GRADE9_LOWER_2013,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-yilin-grade9-upper-appendices",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_YILIN_GRADE9_UPPER_APPENDICES,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-yilin-grade9-upper-workbook",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_YILIN_GRADE9_UPPER_WORKBOOK,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-pep-grade8-upper-lexicon",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_PEP_GRADE8_UPPER_LEXICON,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-pep-grade8-upper-appendices",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_PEP_GRADE8_UPPER_APPENDICES,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-pep-grade8-lower-lexicon",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_PEP_GRADE8_LOWER_LEXICON,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-pep-grade8-lower-appendices",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_PEP_GRADE8_LOWER_APPENDICES,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-pep-grade9-upper-appendices",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_PEP_GRADE9_UPPER_APPENDICES,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-lujiao-54-grade8-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_LUJIAO_GRADE8_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-shanghai-54-grade9-lower-2013",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_SHANGHAI_GRADE9_LOWER_2013,
                )
            }),
        )
        .route(
            "/api/practice/english-junior-lujiao-54-grade9",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_JUNIOR_LUJIAO_GRADE9,
                )
            }),
        )
        .route(
            "/api/practice/english-senior-fltrp-required1",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_SENIOR_FLTRP_REQUIRED1,
                )
            }),
        )
        .route(
            "/api/practice/english-senior-fltrp-required2",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_SENIOR_FLTRP_REQUIRED2,
                )
            }),
        )
        .route(
            "/api/practice/english-senior-fltrp-required3",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_SENIOR_FLTRP_REQUIRED3,
                )
            }),
        )
        .route(
            "/api/practice/english-senior-fltrp-selective1",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_SENIOR_FLTRP_SELECTIVE1,
                )
            }),
        )
        .route(
            "/api/practice/english-senior-fltrp-selective2",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_SENIOR_FLTRP_SELECTIVE2,
                )
            }),
        )
        .route(
            "/api/practice/english-senior-fltrp-selective3",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_SENIOR_FLTRP_SELECTIVE3,
                )
            }),
        )
        .route(
            "/api/practice/english-senior-fltrp-selective4",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::ENGLISH_SENIOR_FLTRP_SELECTIVE4,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-five-four-grade6-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE6_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-five-four-grade6-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE6_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-five-four-grade7-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE7_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-five-four-grade7-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE7_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-five-four-grade8-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE8_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-five-four-grade8-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE8_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-five-four-grade9-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE9_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-five-four-grade9-lower-2019",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_FIVE_FOUR_GRADE9_LOWER_2019,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-grade7-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_GRADE7_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-grade7-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_GRADE7_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-grade8-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_GRADE8_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-grade8-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_GRADE8_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-grade9-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_GRADE9_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-junior-pep-grade9-lower-2018",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_JUNIOR_PEP_GRADE9_LOWER_2018,
                )
            }),
        )
        .route(
            "/api/practice/chinese-senior-pep-required-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_SENIOR_PEP_REQUIRED_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-senior-pep-required-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_SENIOR_PEP_REQUIRED_LOWER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-senior-pep-selective-upper",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_SENIOR_PEP_SELECTIVE_UPPER,
                )
            }),
        )
        .route(
            "/api/practice/chinese-senior-pep-selective-middle",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_SENIOR_PEP_SELECTIVE_MIDDLE,
                )
            }),
        )
        .route(
            "/api/practice/chinese-senior-pep-selective-lower",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "application/json; charset=utf-8")],
                    crate::standards::CHINESE_SENIOR_PEP_SELECTIVE_LOWER,
                )
            }),
        )
        .route(
            "/practice/english-prep-listen-story-cards.svg",
            get(|| async {
                (
                    [(header::CONTENT_TYPE, "image/svg+xml")],
                    include_str!("../content/practice/english-prep-listen-story-cards.svg"),
                )
            }),
        )
        .route("/audio/{name}", get(question_audio))
        .route("/api/coverage", get(coverage))
        .route("/api/facets", get(facets))
        .route(
            "/api/share-qr",
            get(|State(app): State<App>| async move { Json(app.share_qr.clone()) }),
        )
        .route("/api/topics", get(topics))
        .route("/api/topics/{id}", get(detail))
        .route("/api/topics/{id}/graph", get(neighborhood))
        .route("/api/learners", post(create_learner))
        .route("/api/learners/{id}", get(learner))
        .route("/api/learners/{learner}/diagnoses", post(start))
        .route("/api/learners/{learner}/diagnoses/{id}", get(resume))
        .route(
            "/api/learners/{learner}/diagnoses/{id}/answer",
            post(answer),
        )
        .with_state(Arc::new(Shared {
            graph,
            db: Mutex::new(db),
            share_qr,
            source_url,
        })))
}

async fn question_audio(Path(name): Path<String>, headers: HeaderMap) -> Api<Response> {
    let bytes = crate::audio::wav(&name).ok_or_else(ApiError::missing)?;
    let common = [
        (header::CONTENT_TYPE, "audio/wav"),
        (header::ACCEPT_RANGES, "bytes"),
    ];
    let single_range = headers
        .get(header::RANGE)
        .and_then(|value| value.to_str().ok())
        .and_then(|value| value.strip_prefix("bytes="))
        .filter(|value| !value.contains(','));
    let Some(spec) = single_range else {
        return Ok((common, bytes).into_response());
    };
    match crate::audio::byte_range(spec, bytes.len()) {
        Some(range) => {
            let content_range = format!("bytes {}-{}/{}", range.start, range.end - 1, bytes.len());
            Ok((
                StatusCode::PARTIAL_CONTENT,
                common,
                [(header::CONTENT_RANGE, content_range)],
                &bytes[range],
            )
                .into_response())
        }
        None => Ok((
            StatusCode::RANGE_NOT_SATISFIABLE,
            [(header::CONTENT_RANGE, format!("bytes */{}", bytes.len()))],
        )
            .into_response()),
    }
}

fn share_qr(url: &str) -> Result<Value> {
    let uri = url.parse::<Uri>()?;
    anyhow::ensure!(
        uri.scheme_str() == Some("https")
            && uri.host().is_some()
            && url.len() <= 180
            && !url.contains('#'),
        "JENNY_KNOWLEDGE_SHARE_URL must be a public HTTPS URL of at most 180 bytes"
    );
    let code = qrcode::QrCode::with_error_correction_level(url.as_bytes(), qrcode::EcLevel::M)?;
    let dark: Vec<_> = code
        .to_colors()
        .into_iter()
        .map(|color| color == qrcode::Color::Dark)
        .collect();
    Ok(json!({"width": code.width(), "dark": dark, "url": url}))
}

async fn coverage(State(app): State<App>) -> Json<crate::catalog::Coverage> {
    Json(app.graph.coverage())
}

async fn facets(State(app): State<App>, Query(filter): Query<Filter>) -> Json<Value> {
    let matches = app.graph.search(&Filter {
        subject: filter.subject.clone(),
        ..Filter::default()
    });
    let units: std::collections::BTreeSet<_> = matches
        .iter()
        .flat_map(|topic| filter.units_for(topic))
        .collect();
    let placements = matches.iter().flat_map(|topic| {
        topic
            .editions
            .iter()
            .filter(|edition| filter.matches_edition_level(topic, edition))
    });
    let editions: std::collections::BTreeSet<_> =
        placements.clone().map(|edition| &edition.name).collect();
    let volumes: std::collections::BTreeSet<_> = placements
        .filter(|edition| {
            filter
                .edition
                .as_ref()
                .is_none_or(|name| name == &edition.name)
        })
        .map(|edition| &edition.volume)
        .collect();
    Json(json!({"unit": units, "edition": editions, "volume": volumes}))
}

#[derive(Deserialize)]
struct Pagination {
    offset: Option<usize>,
    limit: Option<usize>,
}

async fn topics(
    State(app): State<App>,
    Query(filter): Query<Filter>,
    Query(page): Query<Pagination>,
) -> Json<Value> {
    let matches = app.graph.search(&filter);
    let offset = page.offset.unwrap_or(0);
    let limit = page.limit.unwrap_or(60).clamp(1, 200);
    let total = matches.len();
    let items: Vec<_> = matches.into_iter().skip(offset).take(limit).collect();
    Json(json!({"total": total, "items": items}))
}

async fn detail(State(app): State<App>, Path(id): Path<String>) -> Api {
    let id = Catalog::canonical_topic_id(&id);
    let topic = app.graph.topics.get(id).ok_or_else(ApiError::missing)?;
    let samples: Vec<_> = app
        .graph
        .questions_for(id)
        .iter()
        .map(|q| &app.graph.questions[q])
        .filter(|q| q.preview)
        .take(2)
        .map(|q| {
            let solution = match &q.key {
                AnswerKey::Choice { options, correct } => options[*correct].clone(),
                AnswerKey::Number { value, unit, .. } => format!("{value}{unit}"),
                AnswerKey::Text { accepted, .. } => accepted.join(" / "),
            };
            let mut sample = json!({"prompt": q.prompt, "solution": solution, "feedback": q.feedback, "figure": q.figure});
            if let Some(name) = &q.audio {
                sample["audio"] = json!(name);
            }
            sample
        })
        .collect();
    let indices = |kind| {
        practice_entries(topic, kind)
            .map(|(index, _)| index)
            .collect::<Vec<_>>()
    };
    let mut data = json!({
        "topic": topic, "source": app.graph.sources[&topic.source],
        "sample_questions": samples, "practice_pages": indices(PracticeKind::Page),
        "practice_sections": indices(PracticeKind::Section),
    });
    if matches!(
        topic.subject.as_str(),
        "物理" | "化学" | "信息科技" | "科学" | "技术与工程"
    ) {
        let clauses = crate::standards::pages::lookup(&app.graph, id);
        if !clauses.is_empty() {
            data["standard_pages"] = json!(clauses);
        }
    }
    let electives = crate::book_pages::electives::readings(topic);
    if !electives.is_empty() {
        data["elective_scans"] = json!(electives);
    }
    let spans = crate::book_pages::spans::readings(topic);
    if !spans.is_empty() {
        data["book_spans"] = json!(spans);
    }
    let pairs = crate::book_pages::source_pairs(topic);
    if !pairs.is_empty() {
        data["source_pairs"] = json!(pairs);
    }
    if let Some(note) = crate::book_pages::reference_note(topic) {
        data["reference_note"] = json!(note);
    }
    let lessons = crate::book_pages::lesson_readings(topic);
    if !lessons.is_empty() {
        data["lesson_readings"] = json!(lessons);
    }
    if topic.subject == "科学" {
        // A platform image number alone is not a reliable PDF page identifier.
        let pages: BTreeMap<_, _> = topic
            .editions
            .iter()
            .filter_map(|edition| {
                let reference = edition.reference.as_ref()?;
                let page = crate::science_pages::lookup(reference)?;
                (edition.reader.as_ref() != Some(&page.url)).then_some((reference, page))
            })
            .collect();
        if !pages.is_empty() {
            data["science_pages"] = json!(pages);
        }
    }
    let field = match topic.subject.as_str() {
        "信息科技" => "it_pages",
        "历史" | "道德与法治" | "思想政治" => "social_pages",
        "技术与工程" => "engineering_pages",
        "物理" => "physics_pages",
        "化学" => "chemistry_pages",
        "地理" => "geography_pages",
        "生物" => "biology_pages",
        "科学" => "primary_pages",
        _ => return Ok(Json(data)),
    };
    let pages = if topic.subject == "信息科技" {
        crate::book_pages::it(topic)
    } else {
        crate::book_pages::readings(topic)
    };
    if !pages.is_empty() {
        let volumes = crate::book_pages::volumes::readings(topic, &pages);
        if !volumes.is_empty() {
            data["volume_pages"] = json!(volumes);
        }
        data[field] = json!(pages);
    }
    if matches!(topic.subject.as_str(), "物理" | "科学") {
        let passages = crate::book_pages::passages(topic);
        if !passages.is_empty() {
            data["reading_pages"] = json!(passages);
        }
    }
    Ok(Json(data))
}

#[derive(Deserialize)]
struct Depth {
    before: Option<String>,
    after: Option<String>,
}

async fn neighborhood(
    State(app): State<App>,
    Path(id): Path<String>,
    Query(depth): Query<Depth>,
) -> Api {
    let id = Catalog::canonical_topic_id(&id);
    if !app.graph.topics.contains_key(id) {
        return Err(ApiError::missing());
    }
    let (nodes, links) = app.graph.neighborhood(
        id,
        parse_depth(depth.before.as_deref(), 2)?,
        parse_depth(depth.after.as_deref(), 1)?,
    );
    Ok(Json(json!({"nodes": nodes, "links": links})))
}

fn parse_depth(value: Option<&str>, default: usize) -> Api<usize> {
    match value {
        None => Ok(default),
        Some("all") => Ok(usize::MAX),
        Some(depth) => depth
            .parse()
            .map_err(|_| ApiError::invalid("图谱层数需要填非负整数或 all")),
    }
}

#[derive(Deserialize)]
struct NewLearner {
    nickname: String,
}

async fn create_learner(State(app): State<App>, Json(input): Json<NewLearner>) -> Api {
    let nickname = input.nickname.trim();
    if nickname.is_empty()
        || nickname.chars().count() > 24
        || nickname.chars().any(char::is_control)
    {
        return Err(ApiError::invalid("请输入 1 到 24 个字符的昵称"));
    }
    let id = Uuid::new_v4().to_string();
    app.db
        .lock()
        .map_err(ApiError::unavailable)?
        .execute(
            "INSERT INTO learner (id, nickname) VALUES (?1, ?2)",
            (&id, nickname),
        )
        .map_err(ApiError::unavailable)?;
    Ok(Json(json!({"id": id, "nickname": nickname})))
}

#[derive(Serialize)]
struct SavedDiagnosis {
    id: String,
    updated_at: String,
    first_topic: String,
    answered: usize,
    complete: bool,
}

async fn learner(State(app): State<App>, Path(id): Path<Uuid>) -> Api {
    let id = id.to_string();
    let db = app.db.lock().map_err(ApiError::unavailable)?;
    let nickname: String = db
        .query_row("SELECT nickname FROM learner WHERE id = ?1", [&id], |row| {
            row.get(0)
        })
        .optional()
        .map_err(ApiError::unavailable)?
        .ok_or_else(ApiError::missing)?;
    let mut statement = db.prepare("SELECT id, body, updated_at FROM diagnosis WHERE learner_id = ?1 ORDER BY updated_at DESC, rowid DESC LIMIT 100")
        .map_err(ApiError::unavailable)?;
    let rows = statement
        .query_map([&id], |row| {
            Ok((
                row.get::<_, String>(0)?,
                row.get::<_, String>(1)?,
                row.get::<_, String>(2)?,
            ))
        })
        .map_err(ApiError::unavailable)?;
    let mut diagnoses = Vec::new();
    for row in rows {
        let (id, body, updated_at) = row.map_err(ApiError::unavailable)?;
        let session = Session::restore(&body).map_err(ApiError::unavailable)?;
        let report = session.report(&app.graph);
        let first_topic = report
            .focus
            .first()
            .and_then(|id| app.graph.topics.get(id))
            .map_or("学习测评", |node| node.title.as_str())
            .to_owned();
        diagnoses.push(SavedDiagnosis {
            id,
            updated_at,
            first_topic,
            answered: report.answered,
            complete: session.next(&app.graph).is_none(),
        });
    }
    Ok(Json(
        json!({"id": id, "nickname": nickname, "diagnoses": diagnoses}),
    ))
}

#[derive(Deserialize)]
struct Start {
    topic: Option<String>,
    scope: Option<Filter>,
    page: Option<PracticeSelection>,
    section: Option<PracticeSelection>,
    reading: Option<ReadingSelection>,
    budget: Option<usize>,
}

async fn start(State(app): State<App>, Path(learner): Path<Uuid>, Json(input): Json<Start>) -> Api {
    let id = Uuid::new_v4();
    let budget = input.budget.unwrap_or(16);
    let seed = Some(id.as_u128() as u64);
    let session = match (
        input.topic,
        input.scope,
        input.page,
        input.section,
        input.reading,
    ) {
        (Some(topic), None, None, None, None) => {
            Session::start(&app.graph, vec![topic], budget, seed)
        }
        (None, Some(scope), None, None, None) => {
            Session::start_in_scope(&app.graph, &scope, budget, seed)
        }
        (None, None, Some(page), None, None) => {
            Session::start_at_entry(&app.graph, page, PracticeKind::Page, budget, seed)
        }
        (None, None, None, Some(section), None) => {
            Session::start_at_entry(&app.graph, section, PracticeKind::Section, budget, seed)
        }
        (None, None, None, None, Some(reading)) => {
            Session::start_at_reading(&app.graph, reading, budget, seed)
        }
        _ => {
            return Err(ApiError::invalid(
                "请选择单个知识点、一页教材、一个栏目、一份对读材料或一个筛选范围",
            ));
        }
    }
    .map_err(|e| ApiError::invalid(e.to_string()))?;
    let body = serde_json::to_string(&session).map_err(ApiError::unavailable)?;
    let id = id.to_string();
    let db = app.db.lock().map_err(ApiError::unavailable)?;
    let count = db
        .execute(
            "INSERT INTO diagnosis (id, learner_id, body)
        SELECT ?1, id, ?3 FROM learner WHERE id = ?2",
            (&id, learner.to_string(), body),
        )
        .map_err(ApiError::unavailable)?;
    if count == 0 {
        return Err(ApiError::missing());
    }
    Ok(Json(view(&app.graph, &id, &session)))
}

fn load(db: &Connection, learner: &str, id: &str) -> Api<Session> {
    let body: String = db
        .query_row(
            "SELECT body FROM diagnosis WHERE learner_id = ?1 AND id = ?2",
            (learner, id),
            |row| row.get(0),
        )
        .optional()
        .map_err(ApiError::unavailable)?
        .ok_or_else(ApiError::missing)?;
    Session::restore(&body).map_err(ApiError::unavailable)
}

async fn resume(State(app): State<App>, Path((learner, id)): Path<(Uuid, Uuid)>) -> Api {
    let db = app.db.lock().map_err(ApiError::unavailable)?;
    let id = id.to_string();
    let session = load(&db, &learner.to_string(), &id)?;
    Ok(Json(view(&app.graph, &id, &session)))
}

async fn answer(
    State(app): State<App>,
    Path((learner, id)): Path<(Uuid, Uuid)>,
    Json(submission): Json<Submission>,
) -> Api {
    let mut db = app.db.lock().map_err(ApiError::unavailable)?;
    let learner = learner.to_string();
    let id = id.to_string();
    let transaction = db
        .transaction_with_behavior(rusqlite::TransactionBehavior::Immediate)
        .map_err(ApiError::unavailable)?;
    let mut session = load(&transaction, &learner, &id)?;
    let correction = session
        .answer(&app.graph, &submission)
        .map_err(|e| ApiError::invalid(e.to_string()))?;
    let body = serde_json::to_string(&session).map_err(ApiError::unavailable)?;
    transaction.execute("UPDATE diagnosis SET body = ?3, updated_at = CURRENT_TIMESTAMP WHERE learner_id = ?1 AND id = ?2",
        (&learner, &id, body)).map_err(ApiError::unavailable)?;
    transaction.commit().map_err(ApiError::unavailable)?;
    Ok(Json(
        json!({"correction": correction, "session": view(&app.graph, &id, &session)}),
    ))
}

fn view(graph: &Catalog, id: &str, session: &Session) -> Value {
    let report = session.report(graph);
    let next = session.next(graph).map(VisibleQuestion::from);
    let mut names = std::collections::BTreeMap::new();
    let mut subjects = std::collections::BTreeMap::new();
    for id in report.topics.keys() {
        if let Some(topic) = graph.topics.get(id) {
            names.insert(id, &topic.title);
            subjects.insert(id, &topic.subject);
        }
    }
    json!({"id": id, "next": next, "report": report, "names": names, "subjects": subjects})
}
