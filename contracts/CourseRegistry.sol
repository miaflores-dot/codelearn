// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CourseRegistry {
    struct Certificate {
        address student;
        string courseSlug;
        uint256 completedAt;
        bool valid;
    }

    address public owner;

    // student => courseSlug => enrolled
    mapping(address => mapping(string => bool)) private enrollments;
    // student => courseSlug => Certificate
    mapping(address => mapping(string => Certificate)) private certificates;
    // student => list of enrolled slugs
    mapping(address => string[]) private enrolledCourses;
    // total certificates issued
    uint256 public totalCertificates;

    event CourseEnrolled(address indexed student, string courseSlug);
    event CertificateIssued(address indexed student, string courseSlug, uint256 timestamp);

    constructor() {
        owner = msg.sender;
    }

    function enrollCourse(string calldata courseSlug) external {
        require(bytes(courseSlug).length > 0, "Slug invalido");
        require(!enrollments[msg.sender][courseSlug], "Ya inscrito");

        enrollments[msg.sender][courseSlug] = true;
        enrolledCourses[msg.sender].push(courseSlug);

        emit CourseEnrolled(msg.sender, courseSlug);
    }

    function claimCertificate(string calldata courseSlug) external {
        require(enrollments[msg.sender][courseSlug], "No inscrito en este curso");
        require(!certificates[msg.sender][courseSlug].valid, "Certificado ya emitido");

        certificates[msg.sender][courseSlug] = Certificate({
            student: msg.sender,
            courseSlug: courseSlug,
            completedAt: block.timestamp,
            valid: true
        });

        totalCertificates++;
        emit CertificateIssued(msg.sender, courseSlug, block.timestamp);
    }

    function isEnrolled(address student, string calldata courseSlug) external view returns (bool) {
        return enrollments[student][courseSlug];
    }

    function hasCertificate(address student, string calldata courseSlug) external view returns (bool) {
        return certificates[student][courseSlug].valid;
    }

    function getCertificate(address student, string calldata courseSlug)
        external view returns (uint256 completedAt, bool valid)
    {
        Certificate memory cert = certificates[student][courseSlug];
        return (cert.completedAt, cert.valid);
    }

    function getEnrolledCourses(address student) external view returns (string[] memory) {
        return enrolledCourses[student];
    }
}
